
export type NoteCategory =
  | "Work"
  | "Personal"
  | "Ideas"
  | "Others";

export type NoteColor =
  | "#d9c8ff"
  | "#fff0a8"
  | "#c8f2d0"
  | "#ffcbd8";

export interface Note {
  id: string;
  title: string;
  content: string;
  category: NoteCategory;
  color: NoteColor;
  pinned: boolean;
  createdAt: string;
}

export type NoteFormValues = Omit<
  Note,
  "id" | "pinned" | "createdAt"
>;
