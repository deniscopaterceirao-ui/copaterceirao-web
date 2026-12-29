import { useSnackbar } from "notistack";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../../infra/api";
import { useTeamService } from "../../services/useTeamService";

export function useChampionship() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { enqueueSnackbar } = useSnackbar();
  const [payload, setPayload] = useState({});
  const [championshipKeys, setChampionshipKeys] = useState([]);
  const [payloadEdit, setPayloadEdit] = useState({});
  const [openStartChampionship, setOpenStartChampionship] = useState(false);
  const [openResetChampionship, setOpenResetChampionship] = useState(false);

  const championshipId = searchParams.get("id");
  const queryClient = useQueryClient();
  const { fetchTeams } = useTeamService();
  const { data: allTeams, isLoading: loadingTeams } = useQuery(
    "teams",
    fetchTeams
  );
  const teams = [...(allTeams || [])]
    .map((team) => ({
      ...team,
      enrolled: team.championships.some(
        ({ id }) => String(id) === championshipId
      ),
    }))
    .sort((teamA, teamB) =>
      (teamA.name || "").localeCompare(teamB.name || "")
    );
  const enrolledTeams = teams.filter((team) => team.enrolled);

  const { mutate: toggleTeam, isLoading: savingTeam } = useMutation(
    ({ id, enrolled }) => {
      const url = `/championship/${championshipId}/teams/${id}`;
      return enrolled ? api.delete(url) : api.put(url);
    },
    {
      onSuccess: (_, { name, enrolled }) =>
        enqueueSnackbar(
          `Goll!! ${name || "Time"} ${
            enrolled ? "saiu do" : "entrou no"
          } campeonato`,
          { variant: "success" }
        ),
      onError: () =>
        enqueueSnackbar("Na trave!! Ocorreu um erro ao mudar os times", {
          variant: "error",
        }),
      onSettled: () => queryClient.invalidateQueries("teams"),
    }
  );

  const fetchChampionship = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(
        `/championship/${searchParams.get(
          "id"
        )}`
      );
      setPayload(data);
      setPayloadEdit({
        name: data.name,
        hasKeys: (data.keyNumber || 0) > 0,
        keyNumber: data.keyNumber || 0,
        gamePerKeys: data.gamePerKeys || 0,
      });
      setLoading(false);
    } catch (error) {
      setLoading(false);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar o campeonato", {
        variant: "error",
      });
    }
  };

  const updateChampionshp = async (id) => {
    try {
      setLoading(true);
      if (!payloadEdit.name) {
        enqueueSnackbar("Favor preencher todas as informações");
        return;
      }
      await api.put(`/championship/${id}`, {
        name: payloadEdit.name,
        keyNumber: payloadEdit.hasKeys
          ? Number(payloadEdit.keyNumber) || 0
          : 0,
        gamePerKeys: payloadEdit.hasKeys
          ? Number(payloadEdit.gamePerKeys) || 0
          : 0,
      });
      setLoading(false);
      enqueueSnackbar("Goll!! campeonato editado com sucesso", {
        variant: "success",
      });
      await fetchChampionship();
      return;
    } catch (error) {
      console.error(error);
      setLoading(false);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao editar o campeonato", {
        variant: "error",
      });
    }
  };

  const startChampionship = async (id) => {
    try {
      setLoading(true);
      await api.get(`/championship/${id}/start`);
      setLoading(false);
      enqueueSnackbar("Goll!! campeonato iniciado com sucesso", {
        variant: "success",
      });
      navigate("/admin");
      return;
    } catch (error) {
      console.error(error);
      setLoading(false);
      const message = error.message.split("#")[1];
      if (message == "payedIntegration") {
        enqueueSnackbar("Faltam times a ser pagos");
        return;
      }
      if (message == "withoutTeams") {
        enqueueSnackbar("Campeonato sem times");
        return;
      }
      enqueueSnackbar("Na trave!! Ocorreu um erro ao iniciar o campeonato", {
        variant: "error",
      });
    }
  };

  const resetChampionship = async (id) => {
    try {
      setLoading(true);
      await api.put(`/championship/${id}/reset`);
      enqueueSnackbar("Goll!! campeonato limpo com sucesso", {
        variant: "success",
      });
      setOpenResetChampionship(false);
      await fetchChampionship();
    } catch (error) {
      console.error(error);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao limpar o campeonato", {
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!searchParams.get("id")) {
      navigate("/");
      return;
    }
    fetchChampionship();
  }, []);

  return {
    championshipKeys,
    updateChampionshp,
    loading,
    payload,
    payloadEdit,
    setPayload,
    setPayloadEdit,
    startChampionship,
    openStartChampionship,
    setOpenStartChampionship,
    resetChampionship,
    openResetChampionship,
    setOpenResetChampionship,
    fetchChampionship,
    teams,
    enrolledTeams,
    loadingTeams,
    savingTeam,
    toggleTeam,
  };
}
