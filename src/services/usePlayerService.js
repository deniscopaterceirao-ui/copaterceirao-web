import { useSnackbar } from "notistack";
import api from "../infra/api";
import { uploadmage } from "../utils";
import { useSearchParams } from "react-router-dom";

export const usePlayerService = () => {
    const { enqueueSnackbar } = useSnackbar();
    const [searchParams] = useSearchParams();

    const cleanInfractionsPlayer = async (player) => {
        try {
            const { data } = await api.put(`/player/${player.id}`, { infractions: 0 });
            enqueueSnackbar("Goll!! o jogador foi limpo com sucesso", {
                variant: "success",
            });
            return data;
        } catch (error) {
            enqueueSnackbar(
                "Na trave!! Ocorreu um erro ao limpar as infrações do jogador",
                {
                    variant: "error",
                }
            );
        }
    }
    const insertPlayerInTeam = async ({ teamId, playerId }) => {
        try {
            await api.put(`/player/${playerId}/insert-team/${teamId}`);
        } catch (e) {
            enqueueSnackbar(
                "Na trave!! Ocorreu um erro ao entrar no time",
                {
                    variant: "error",
                }
            );
            throw Error(e.message)
        }
    }
    const getPlayer = async ({ withoutErrorAlert } = { withoutErrorAlert: false }) => {
        try {
            const { data: userAuth } = await api.post("/auth/profile");
            const { data } = await api.get(`/player/${userAuth.playerId}`);
            return data
        } catch (error) {
            if (!withoutErrorAlert) {
                enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar o jogador", {
                    variant: "error",
                });
            }
        }
    }
    return {
        cleanInfractionsPlayer,
        insertPlayerInTeam,
        getPlayer,
    }
}



