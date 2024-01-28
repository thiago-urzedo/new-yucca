import { create } from "zustand"

export const useLoadingStore = create((set) =>({
    state: {
       loading: false,
    },
    actions: {
       setLoading: (status) => {
            set((state) => ({state: {...state.state, loading: status}}));
       }
    }
}))
