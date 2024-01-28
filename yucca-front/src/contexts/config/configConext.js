import { api } from "../../api/axios";
import { create } from "zustand";
import { useLoadingStore } from "../loading/loadingContext";

const { actions: { setLoading } } = useLoadingStore.getState();

export const useConfigStore = create((set) => {
    return {
        config: {
            testData: null,
            newTerms: {
                conteudo: [],
                genero: []
            },
            crawler: {
                maxSeedPages: 100,
                maxVisitedPages: 100,
                genreWeight: 0.7,
                contentWeight: 0.3,
                urlWeight: 0.5,
                genreContentWeight: 0.5,
                expandTerms: true,
                heuristic: 'kmeans',
            }
        },
        actions: {
            setCrawlerConfig: (crawlerConfig) => {
                set((state) => ({
                    ...state,
                    config: {
                        ...state.config,
                        crawler: crawlerConfig
                    }
                }));
            },
            getTestData: async () => {
                try {
                    const response = await api.get('/test');
                    set((state) => ({
                        ...state, 
                        config: {
                            testData: response.data 
                        }
                    }));
                    return response.data;
                } catch(error) {
                    console.error(error);
                }
            },
            postConfigureTerms: async (formData) => {
                try {
                    //setLoading(true);
                    const response = await api.post('/configure/terms', formData, {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    });

                    set((state) => ({
                        ...state, 
                        config: {
                            ...state.config,
                            newTerms: response.data 
                        }
                    }));

                    //setLoading(false);

                    return response.data;
                } catch(error) {
                    console.error(error);
                }
            }
        }
    }
})