import { defineStore } from 'pinia'

type FavId = number
const STORAGE_KEY = 'favorites'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    items: [] as FavId[],
  }),

  getters: {
    all:   (s): FavId[] => s.items,
    count: (s): number  => s.items.length,
    isFav: (s) => (id: FavId): boolean => s.items.includes(id),
  },

  actions: {
    add(id: FavId) {
      if (!this.items.includes(id)) {
        this.items.push(id)
        this.save()
      }
    },
    remove(id: FavId) {
      this.items = this.items.filter(x => x !== id)
      this.save()
    },
    toggle(id: FavId) {
      this.isFav(id) ? this.remove(id) : this.add(id)
    },
    clear() {
      this.items = []
      this.save()
    },

    hydrate() {
      if (typeof localStorage === 'undefined') return
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        this.items = raw ? JSON.parse(raw) : []
      } catch {
        this.items = []
      }
    },

    save() {
      if (typeof localStorage === 'undefined') return
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
  },
})
