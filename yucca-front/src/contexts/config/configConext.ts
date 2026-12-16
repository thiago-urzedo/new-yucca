import { create } from "zustand";
import { api } from "../../api/axios";
import { CrawlerConfig, GeneratedTerms } from "../../types/crawler";

export const DEFAULT_CRAWLER_CONFIG: CrawlerConfig = {
    maxSeedPages: 10,
    maxVisitedPages: 100,
    genreWeight: 0.7,
    contentWeight: 0.3,
    urlWeight: 0.5,
    genreContentWeight: 0.5,
    expandTerms: true,
    heuristic: "kmeans",
};

interface ConfigStore {
    config: {
        newTerms: GeneratedTerms;
        crawler: CrawlerConfig;
    };
    actions: {
        setCrawlerConfig: (crawlerConfig: CrawlerConfig) => void;
        postConfigureTerms: (formData: FormData) => Promise<GeneratedTerms | undefined>;
    };
}

export const useConfigStore = create<ConfigStore>((set) => ({
    config: {
        newTerms: {
            conteudo: [],
            genero: []
        },
        crawler: DEFAULT_CRAWLER_CONFIG,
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
        postConfigureTerms: async (formData) => {
            try {
                const response = await api.post<GeneratedTerms>("/configure/terms", formData, {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                });

                set((state) => ({
                    ...state,
                    config: {
                        ...state.config,
                        newTerms: response.data
                    }
                }));

                return response.data;
            } catch (error) {
                console.error(error);
            }
        }
    }
}));
