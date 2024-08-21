import { api } from "../../api/axios";
import { create } from "zustand";

export const useCrawlerStore = create((set) => {
    return {
        data: {
            collection: [],
            config: {
                maxSeedPages: 0,
                maxVisitedPages: 0,
                genreWeight: 0,
                contentWeight: 0,
                urlWeight: 0,
                genreContentWeight: 0,
                expandTerms: true,
                heuristic: '',
            },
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
                    const response = await api.post("/start/collect", formData);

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
                    const response = await api.post("/download/collection", formData, {
                        responseType: 'arraybuffer',
                    }).then((response) => {
                        // create file link in browser's memory
                        const href = URL.createObjectURL(new Blob([response.data], {type: "application/zip"}));
                    
                        // create "a" HTML element with href to file & click
                        const link = document.createElement('a');
                        link.href = href;
                        link.target = "_blank"
                        link.setAttribute('download', 'collection.zip'); //or any other extension
                        document.body.appendChild(link);
                        link.click();
                    
                        // clean up "a" element & remove ObjectURL
                        document.body.removeChild(link);
                        URL.revokeObjectURL(href);
                    });


                    return response;
                } catch (error) {
                    console.error(error);
                }
            }
        }
    }
})