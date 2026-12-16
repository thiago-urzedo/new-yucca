import { create } from "zustand";

interface LoadingStore {
    state: {
        loading: boolean;
    };
    actions: {
        setLoading: (status: boolean) => void;
    };
}

export const useLoadingStore = create<LoadingStore>((set) => ({
    state: {
        loading: false,
    },
    actions: {
        setLoading: (status) => {
            set((state) => ({ state: { ...state.state, loading: status } }));
        }
    }
}));
