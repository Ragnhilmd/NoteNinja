// Base types for common fields
type Timestamp = {
  created_at: Date;
  updated_at?: Date;
};

type BaseId = {
  id: string;
};

// User profile related types
export interface Profile extends BaseId, Timestamp {
  uname: string;
  fname: string;
  lname: string;
  admin: boolean;
  auth_users_id: string;
}

// Class related types
export interface Class extends BaseId, Timestamp {
  name: string;
  class_code: string;
  description: string;
  active: boolean;
  icon: string;
}

// Note related types
export interface Note extends BaseId, Timestamp {
  name: string;
  content: string;
    slug: string;
  publisher: string;
  publisher_id?: string;
}

// Comment related types
export interface Comment{
  comment_ID: string; // Must be primitive to not break key in mapping of comment-display.tsx
  created_at: Date;
  kommentar: string;
  author: string;
  note_id: string;
  profiles: CommentProfile;
}
export interface RawComment {
  comment_ID: string;
  created_at: string; // Typically returned as an ISO string from the database
  kommentar: string;
  note_id: string;
  author: string;
  profiles: CommentProfile[] | CommentProfile;
}
export interface CommentProfile {
  id: string;
  uname: string;
}

// Group related types
export interface Group extends BaseId, Timestamp {
  name: string;
  description?: string;
  created_by: string;
}

// Tag related types
export interface Tag extends BaseId {
  created_at: Date;
  text: string;
}

// Junction/Relation types
export interface Favorite extends BaseId {
  note_id: string;
  profile_id: string;
}

export interface ClassNote extends BaseId {
  class_id: string;
  note_id: string;
}

export interface GroupNote extends BaseId {
  note_id: string;
  group_id: string;
}

export interface TaggedNote extends BaseId {
  note_id: string;
  tag_id: string;
}

export interface Member extends BaseId {
  profile_id: string;
  group_id: string;
}

// Response types for API calls
export type ApiResponse<T> = {
  data: T;
  error: string | null;
};

// Collection types for lists
export type NoteCollection = {
  notes: Note[];
  total: number;
};

export type ClassCollection = {
  classes: Class[];
  total: number;
};

export type GroupCollection = {
  groups: Group[];
  total: number;
};

// Request types for creating/updating
export type CreateNoteRequest = Omit<Note, "id" | "created_at" | "updated_at">;
export type UpdateNoteRequest = Partial<CreateNoteRequest>;

export type CreateClassRequest = Omit<
  Class,
  "id" | "created_at" | "updated_at"
>;
export type UpdateClassRequest = Partial<CreateClassRequest>;

export type CreateGroupRequest = Omit<
  Group,
  "id" | "created_at" | "updated_at"
>;
export type UpdateGroupRequest = Partial<CreateGroupRequest>;
