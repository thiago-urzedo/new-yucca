import { api } from "../../api/axios";
import { create } from "zustand";

export const useConfigStore = create((set) => {
    return {
        config: {
            testData: null,
            newTerms: {
                conteudo: [],
                genero: []
            }
        },
        actions: {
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
                    const response = await api.post('/configure/terms', formData, {
                        headers: {
                            'Content-Type': 'multipart/form-data'
                        }
                    });

                    set((state) => ({
                        ...state, 
                        config: {
                            newTerms: response.data 
                        }
                    }));

                    return response.data;
                } catch(error) {
                    console.error(error);
                }
            }
        }
    }
})