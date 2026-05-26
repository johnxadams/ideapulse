export interface HistoryEntry {
  date: number;
  type: "success" | "commit";
  text: string;
}

export interface Idea {
  id: string;
  title: string;
  createdAt: number;
  lastFedAt: number;
  currentFocus: string | null;
  history: HistoryEntry[];
  isArchived: boolean;
}
