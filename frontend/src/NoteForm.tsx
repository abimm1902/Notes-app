
import { useState, useEffect, useRef } from "react";
import { useBlocker } from "react-router-dom";

import {
  selectAllNotes,
} from "./features/notes/notesSlice";

import { useAppSelector } from "./store/hooks";

import type {
  Note,
  NoteCategory,
  NoteColor,
  NoteFormValues,
} from "./types/note";

// FORM PROPS
interface NoteFormProps {
  editingNote?: Note;
  onAddNote?: (note: NoteFormValues) => Promise<boolean>;
  onUpdateNote?: (note: NoteFormValues) => Promise<boolean>;
  saving: boolean;
  onCancelEdit?: () => void;
}

// FORM DATA BEFORE VALIDATION
interface NoteDraft {
  title: string;
  content: string;
  category: NoteCategory | "";
  color: NoteColor;
}

// VALIDATION ERROR TYPES
type FormErrors = Partial<
  Record<keyof NoteDraft, string>
>;

function NoteForm(props: NoteFormProps) {
  const [title, setTitle] = useState<string>("");
  const [content, setContent] = useState<string>("");
  const [category, setCategory] = useState<NoteCategory | "">("");
  const [color, setColor] = useState<NoteColor>("#d9c8ff");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSaved, setIsSaved] = useState<boolean>(false);

  const isSavingRef = useRef<boolean>(false);

  const notes = useAppSelector(selectAllNotes);

  const initialForm: NoteDraft = {
    title: props.editingNote?.title || "",
    content: props.editingNote?.content || "",
    category: props.editingNote?.category || "",
    color: props.editingNote?.color || "#d9c8ff",
  };

  const hasUnsavedChanges =
    !isSaved &&
    (
      title.trim() !== initialForm.title ||
      content.trim() !== initialForm.content ||
      category !== initialForm.category ||
      color !== initialForm.color
    );

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      Boolean(hasUnsavedChanges) &&
      !isSavingRef.current &&
      currentLocation.pathname !== nextLocation.pathname
  );

  // VALIDATION
  function validate(form: NoteDraft): FormErrors {
    const newErrors: FormErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Title is required";
    } else if (form.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    } else if (form.title.trim().length > 60) {
      newErrors.title = "Title cannot exceed 60 characters";
    }

    if (!form.content.trim()) {
      newErrors.content = "Content is required";
    } else if (form.content.trim().length < 10) {
      newErrors.content = "Content must be at least 10 characters";
    }

    if (!form.category) {
      newErrors.category = "Please select a category";
    }

    if (!form.color) {
      newErrors.color = "Please choose a note color";
    }

    const duplicateTitle = notes.some((note) => {
      return (
        note.title.trim().toLowerCase() ===
          form.title.trim().toLowerCase() &&
        note.id !== props.editingNote?.id
      );
    });

    if (duplicateTitle) {
      newErrors.title = "A note with this title already exists";
    }

    return newErrors;
  }

  // LOAD EXISTING NOTE
  useEffect(() => {
    if (props.editingNote) {
      setTitle(props.editingNote.title);
      setContent(props.editingNote.content);
      setCategory(props.editingNote.category);
      setColor(props.editingNote.color);
    }
  }, [props.editingNote]);

  // RESET FORM FOR NEW NOTE
  useEffect(() => {
    if (!props.editingNote) {
      setTitle("");
      setContent("");
      setCategory("");
      setColor("#d9c8ff");
    }
  }, [props.editingNote]);

  // FORM SUBMIT
  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> {
    e.preventDefault();

    const formData: NoteDraft = {
      title: title.trim(),
      content: content.trim(),
      category,
      color,
    };

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!category) {
      return;
    }

    const noteDetails: NoteFormValues = {
      ...formData,
      category,
    };

    let success: boolean;

    try {
      // Prevent navigation blocker during save
      isSavingRef.current = true;

      if (props.editingNote) {
        if (!props.onUpdateNote) return;
        success = await props.onUpdateNote(noteDetails);
      } else {
        if (!props.onAddNote) return;
        success = await props.onAddNote(noteDetails);
      }

      if (success === false) {
        isSavingRef.current = false;
        return;
      }

      setIsSaved(true);
      setErrors({});

      if (props.editingNote) {
        setTitle(noteDetails.title);
        setContent(noteDetails.content);
        setCategory(noteDetails.category);
        setColor(noteDetails.color);
      } else {
        setTitle("");
        setContent("");
        setCategory("");
        setColor("#d9c8ff");
      }
    } catch (error) {
      isSavingRef.current = false;
      console.error("Failed to save note:", error);
    }
  }

  // INPUT STYLING
  const inputClass = (field: keyof NoteDraft): string =>
    `mb-[15px] box-border w-full rounded-lg border p-3 text-sm ${
      errors[field] ? "border-red-500" : "border-[#ddd]"
    }`;

  const errorClass = "mt-1 mb-2 text-[13px] text-red-500";

  // AVAILABLE COLORS
  const colors: { value: NoteColor; name: string }[] = [
    { value: "#d9c8ff", name: "Purple" },
    { value: "#fff0a8", name: "Yellow" },
    { value: "#c8f2d0", name: "Green" },
    { value: "#ffcbd8", name: "Pink" },
  ];

  return (
    <form
      className="m-0 rounded-xl bg-white p-[18px] shadow-[0_2px_10px_rgba(0,0,0,0.08)] md:m-5 md:p-[25px]"
      onSubmit={handleSubmit}
    >
      <h2 className="mb-5 text-[#333]">
        {props.editingNote ? "Edit Note" : "Add a New Note"}
      </h2>

      {/* Title */}
      <input
        type="text"
        placeholder="Enter note title"
        value={title}
        maxLength={60}
        className={inputClass("title")}
        onChange={(e) => {
          setTitle(e.target.value);

          if (errors.title) {
            setErrors((prev) => ({ ...prev, title: "" }));
          }
        }}
        onBlur={() => {
          const validationErrors = validate({
            title,
            content,
            category,
            color,
          });

          setErrors((prev) => ({
            ...prev,
            title: validationErrors.title,
          }));
        }}
      />

      {errors.title && <p className={errorClass}>{errors.title}</p>}

      <p className="mb-[15px] text-sm text-[#777]">
        {title.length} / 60 characters
      </p>

      {/* Content */}
      <textarea
        placeholder="Write your note here..."
        rows={4}
        value={content}
        className={inputClass("content")}
        onChange={(e) => {
          setContent(e.target.value);

          if (errors.content) {
            setErrors((prev) => ({ ...prev, content: "" }));
          }
        }}
        onBlur={() => {
          const validationErrors = validate({
            title,
            content,
            category,
            color,
          });

          setErrors((prev) => ({
            ...prev,
            content: validationErrors.content,
          }));
        }}
      />

      {errors.content && <p className={errorClass}>{errors.content}</p>}

      {/* Category */}
      <select
        value={category}
        className={inputClass("category")}
        onChange={(e) => {
          setCategory(e.target.value as NoteCategory | "");

          if (errors.category) {
            setErrors((prev) => ({ ...prev, category: "" }));
          }
        }}
        onBlur={() => {
          const validationErrors = validate({
            title,
            content,
            category,
            color,
          });

          setErrors((prev) => ({
            ...prev,
            category: validationErrors.category,
          }));
        }}
      >
        <option value="">Select Category</option>
        <option value="Work">Work</option>
        <option value="Personal">Personal</option>
        <option value="Ideas">Ideas</option>
        <option value="Others">Others</option>
      </select>

      {errors.category && (
        <p className={errorClass}>{errors.category}</p>
      )}

      {/* Color selection */}
      <div className="mb-5">
        <p className="mb-3 font-bold text-[#555]">
          Choose Note Color
        </p>

        <div
          className={`flex gap-3 rounded-md ${
            errors.color ? "outline outline-1 outline-red-500" : ""
          }`}
          onBlur={() => {
            const validationErrors = validate({
              title,
              content,
              category,
              color,
            });

            setErrors((prev) => ({
              ...prev,
              color: validationErrors.color,
            }));
          }}
        >
          {colors.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-label={item.name}
              title={item.name}
              className={`h-[25px] w-[25px] rounded-full border-0 ${
                color === item.value
                  ? "scale-110 border-[3px] border-[#333]"
                  : ""
              }`}
              style={{ backgroundColor: item.value }}
              onClick={() => {
                setColor(item.value);

                if (errors.color) {
                  setErrors((prev) => ({ ...prev, color: "" }));
                }
              }}
            />
          ))}
        </div>

        {errors.color && (
          <p className={errorClass}>{errors.color}</p>
        )}
      </div>

      {/* Save button */}
      <button
        type="submit"
        className="cursor-pointer rounded-lg border-0 bg-[#7950f2] px-[25px] py-3 text-[15px] text-white disabled:cursor-not-allowed disabled:opacity-60"
        disabled={props.saving}
      >
        {props.saving
          ? "Saving..."
          : props.editingNote
            ? "Save Changes"
            : "Save Note"}
      </button>

      {/* Cancel button */}
      {props.editingNote && (
        <button
          type="button"
          className="ml-3 cursor-pointer rounded-lg border border-[#ddd] bg-white px-[25px] py-3 text-[15px] text-[#333]"
          onClick={props.onCancelEdit}
        >
          Cancel
        </button>
      )}

      {/* Unsaved changes warning */}
      {blocker.state === "blocked" && (
        <div className="mt-5 rounded-lg border border-amber-400 bg-amber-50 p-4">
          <p className="mb-3 text-[#333]">
            You have unsaved changes. Are you sure you want to leave?
          </p>

          <button
            type="button"
            className="mr-3 rounded-md bg-red-600 px-4 py-2 text-white"
            onClick={() => blocker.proceed()}
          >
            Leave Page
          </button>

          <button
            type="button"
            className="rounded-md bg-gray-600 px-4 py-2 text-white"
            onClick={() => blocker.reset()}
          >
            Stay on Page
          </button>
        </div>
      )}
    </form>
  );
}

export default NoteForm;
