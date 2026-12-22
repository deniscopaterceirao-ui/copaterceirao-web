import { useSnackbar } from "notistack";
import api from "../infra/api";

export const useChampionshipService = () => {
    const { enqueueSnackbar } = useSnackbar();

    return {
        createChampionshp: async (payload) => {
            try {
                if (!payload.name || !payload.categoryId) {
                    enqueueSnackbar("Favor preencher todas as informações");
                    return;
                }
                const response = await api.post(`/championship`, payload);
                enqueueSnackbar("Goll!! campeonato criado com sucesso", {
                    variant: "success",
                });
                return response;
            } catch (error) {
                console.error(error);
                enqueueSnackbar("Na trave!! Ocorreu um erro ao criar o campeonato", {
                    variant: "error",
                });
            }
        },
        fetchChampionship: async () => {
            try {
                const { data } = await api.get("/championship");
                return data;
            } catch (error) {
                console.error(error);
                enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar os campeonatos", {
                    variant: "error",
                });
            }
        },
        fetchOneChampionship: async ({ id }) => {
            try {
                const { data } = await api.get(`/championship/${id}`);
                return data;
            } catch (error) {
                console.error(error);
                enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar o campeonato", {
                    variant: "error",
                });
            }
        },
        deleteChampionship: async ({ id }) => {
            try {
                return await api.delete(`/championship/${id}`);
            } catch (error) {
                console.error(error);
                enqueueSnackbar("Na trave!! Ocorreu um erro ao deletar os campeonatos", {
                    variant: "error",
                });
            }
        }
    };
}