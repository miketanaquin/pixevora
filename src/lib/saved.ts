import { create } from "zustand";
import { persist, type PersistStorage } from "zustand/middleware";
import type { Photo } from "./photos";

type SavedData = { items: Photo[] };
type Saved = SavedData & {
  ready: boolean;
  storageFailed: boolean;
  notice: { message: string } | null;
  toggle: (item: Photo) => void;
};

function storageFailure() {
  if (!useSaved.getState().storageFailed) {
    useSaved.setState({ storageFailed: true });
  }
}

const storage: PersistStorage<SavedData> = {
  getItem(name) {
    try {
      const stored = localStorage.getItem(name);
      return stored ? JSON.parse(stored) : null;
    } catch {
      storageFailure();
      return null;
    }
  },
  setItem(name, value) {
    try {
      localStorage.setItem(name, JSON.stringify(value));
    } catch {
      storageFailure();
    }
  },
  removeItem(name) {
    try {
      localStorage.removeItem(name);
    } catch {
      storageFailure();
    }
  },
};

export const useSaved = create<Saved>()(
  persist(
    (set) => ({
      items: [],
      ready: false,
      storageFailed: false,
      notice: null,
      toggle: (photo) =>
        set(({ items }) => {
          const saved = items.some(({ id }) => id === photo.id);
          const { id, image, width, height, alt, url, author, color } = photo;
          return {
            items: saved
              ? items.filter((item) => item.id !== id)
              : [
                  { id, image, width, height, alt, url, author, color },
                  ...items,
                ],
            notice: {
              message: saved
                ? "Removed from saved photographs."
                : "Photograph saved.",
            },
          };
        }),
    }),
    {
      name: "pixevora-saved",
      storage,
      skipHydration: true,
      partialize: (state) => ({ items: state.items }),
      merge: (state, current) => {
        const items = (state as SavedData | undefined)?.items;
        return {
          ...current,
          items: Array.isArray(items)
            ? items.filter((item) => item?.id && item.image && item.author?.url)
            : current.items,
        };
      },
      onRehydrateStorage: () => () => {
        useSaved.setState({ ready: true });
      },
    },
  ),
);
