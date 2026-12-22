import { useSnackbar } from "notistack";
import api from "../infra/api";

const payloadHasAllProperts = (payload) => payload.name && payload.city;
export const useTeamService = () => {
    const { enqueueSnackbar } = useSnackbar();

    return {
        createTeam: async (payload) => {
            try {
                if (!payloadHasAllProperts(payload)) {
                    enqueueSnackbar("Na trave, você precisa digitar todas as informações");
                    return;
                }
                const { data } = await api.post(`/team/`, payload);
                enqueueSnackbar("Goll!! Seu time foi cadastrado com sucesso", {
                    variant: "success",
                });
                return data;
            } catch (error) {
                if (error.message.indexOf("400") > -1) {
                    enqueueSnackbar(
                        `Na trave!! Login do usuário ${error.message.split("{")[1].split("}")[0]
                        } já existe`,
                        {
                            variant: "error",
                        }
                    );
                } else {
                    enqueueSnackbar("Na trave!! Ocorreu um erro ao criar o time", {
                        variant: "error",
                    });
                }
            }
        },
        fetchTeam: async ({ id, withoutErrorAlert }) => {
            try {
                const { data } = await api.get(`/team/${id}`);
                return data
            } catch (error) {
                console.error(error);
                if (!withoutErrorAlert) {
                    enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar os times", {
                        variant: "error",
                    });
                }
            }
        },
        fetchTeams: async () => {
            try {
                const { data } = await api.get("/team");
                return data.teams || data;
            } catch (error) {
                console.error(error);
                enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar os times", {
                    variant: "error",
                });
            }
        },
        fetchTeamsByChampionship: async ({ championshipId }) => {
            try {
                const { data } = await api.get("/team", {
                    params: { championshipId },
                });
                return data.teams || data;
            } catch (error) {
                console.error(error);
                enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar os times do campeonato", {
                    variant: "error",
                });
            }
        },
        fetchTeamsByRoleAndUser: async ({ role, userId }) => {
            try {
                const { data } = await api.get("/team", {
                    params: { role, userId },
                });
                return data.teams || data;
            } catch (error) {
                console.error(error);
                enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar os times do usuário", {
                    variant: "error",
                });
            }
        },
        deleteTeam: async ({ id }) => {
            try {
                const { data } = await api.delete(`/team/${id}`);
                enqueueSnackbar("Goll!! Time deletado com sucesso", { variant: "success" });
                return data
            } catch (error) {
                console.error(error);
                enqueueSnackbar("Na trave!! Ocorreu um erro ao deletar os times", {
                    variant: "error",
                });
            }
        },
        editTeam: async ({ payload, id }) => {
            try {
                if (!payloadHasAllProperts(payload)) {
                    enqueueSnackbar("Na trave, você precisa digitar todas as informações");
                    return;
                }
                const { data } = await api.put(`/team/${id}`, payload);
                enqueueSnackbar("Goll!! Seu cadastro foi efetuado com sucesso", {
                    variant: "success",
                });
                return data;
            } catch (error) {
                if (error.message.indexOf("400") > -1) {
                    enqueueSnackbar(
                        `Na trave!! Login do usuário ${error.message.split("{")[1].split("}")[0]
                        } já existe`,
                        {
                            variant: "error",
                        }
                    );
                } else {
                    enqueueSnackbar("Na trave!! Ocorreu um erro ao editar o time", {
                        variant: "error",
                    });
                }
            }
        },
        generateInviteTeamLink: async ({ id }) => {
            window.navigator.clipboard.writeText(
                `${window.location.origin}/invite-team?id=${id}`
            );
            enqueueSnackbar("Link copiado com sucesso", { variant: "success" });
        }
    }
}