export type Note = {
  id: string; title: string; content: string; category: string;
  updatedAt: string; color: 'lavender' | 'peach' | 'mint' | 'blue';
  favorite: boolean; archived: boolean;
}
