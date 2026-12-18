export type Toast = {
  id: number;
  kind: 'xp' | 'achievement' | 'mission' | 'info' | 'error' | 'success' | 'level';
  title: string;
  body?: string;
};

type Listener = (t: Toast) => void;
const listeners = new Set<Listener>();
let nextId = 1;

export function notify(t: Omit<Toast, 'id'>) {
  const toast = { ...t, id: nextId++ };
  for (const l of listeners) l(toast);
}

export function onToast(l: Listener): () => void {
  listeners.add(l);
  return () => listeners.delete(l);
}
