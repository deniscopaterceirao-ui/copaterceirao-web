import { useSnackbar } from "notistack";
import api from "../infra/api";

export const useCategoryGameService = () => {
    const { enqueueSnackbar } = useSnackbar();

    return {
        fetchCategoryGame: async () => {
            try {
                const { data } = await api.get(`/categoryGame`);
                return data
            } catch (error) {
                console.error(error);
                enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar as categorias", {
                    variant: "error",
                });
            }
        }
    }
}