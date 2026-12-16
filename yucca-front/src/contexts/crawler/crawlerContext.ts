import { AxiosResponse } from "axios";
import { create } from "zustand";
import { api } from "../../api/axios";
import {
    CollectedConfig,
    CollectionItem,
    ExportCollectionRequest,
    StartCollectRequest,
    StartCollectResponse,
    Terms,
} from "../../types/crawler";

interface CrawlerStore {
    data: {
        collection: CollectionItem[];
        config: CollectedConfig | null;
        seedUrls: string[];
        terms: Terms;
        similarity: number;
    };
    actions: {
        postSendConfigAndTerms: (formData: StartCollectRequest) => Promise<AxiosResponse<StartCollectResponse> | undefined>;
        postExportCollection: (formData: ExportCollectionRequest) => Promise<void>;
    };
}

export const useCrawlerStore = create<CrawlerStore>((set) => ({
    data: {
        collection: [],
        config: null,
        seedUrls: [],
        terms: {
            content: [],
            genre: []
        },
        similarity: 0
    },
    actions: {
        postSendConfigAndTerms: async (formData) => {
            try {
                const response = await api.post<StartCollectResponse>("/start/collect", formData);

                set((state) => ({
                    ...state,
                    data: {
                        collection: response.data.collection,
                        config: response.data.config,
                        seedUrls: response.data.seeds_urls,
                        terms: response.data.terms,
                        similarity: response.data.similarity
                    }
                }));

                return response;
            } catch (error) {
                console.error(error);
            }
        },
        postExportCollection: async (formData) => {
            try {
                const response = await api.post<ArrayBuffer>("/download/collection", formData, {
                    responseType: "arraybuffer",
                });

                const href = URL.createObjectURL(new Blob([response.data], { type: "application/zip" }));

                const link = document.createElement("a");
                link.href = href;
                link.target = "_blank";
                link.setAttribute("download", "collection.zip");
                document.body.appendChild(link);
                link.click();

                document.body.removeChild(link);
                URL.revokeObjectURL(href);
            } catch (error) {
                console.error(error);
            }
        }
    }
}));
