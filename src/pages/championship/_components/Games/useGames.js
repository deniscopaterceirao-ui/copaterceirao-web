import { useSnackbar } from "notistack";
import { useEffect, useRef, useState } from "react";
import api from "../../../../infra/api";

export function useGames({ gameId, teams, onTeamsChange }) {
  const [openEditGame, setOpenEditGame] = useState(false);
  const [teamsState, setTeams] = useState(teams);
  const [teamsToAdd, setTeamsToAdd] = useState(teams);
  const [loading, setLoading] = useState(false);
  const selectRef = useRef();
  const { enqueueSnackbar } = useSnackbar();

  const addTeam = () => {
    if (
      selectRef?.current &&
      !teamsToAdd.find((teamAdded) => teamAdded.id == selectRef.current.value)
    ) {
      setTeamsToAdd((oldValue) => [
        {
          id: selectRef.current.value,
          name: selectRef.current.options[selectRef.current.selectedIndex].text,
        },
        ...oldValue,
      ]);
    }
  };

  const updateSumulaAddTeams = async () => {
    try {
      setLoading(true);
      const { data } = await api.put(`/sumula/${gameId}/teams`, {
        teams: teamsToAdd.map(({ id }) => id),
      });
      setLoading(false);
      setTeams(data?.teams);
      setOpenEditGame(false);
      onTeamsChange?.();
    } catch (error) {
      setLoading(false);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao adicionar os times", {
        variant: "error",
      });
    }
  };

  const setCleanTeams = async () => {
    try {
      setLoading(true);
      await api.put(`/sumula/${gameId}/teams`, {
        teams: [],
      });
      setLoading(false);
      setTeams([]);
      setTeamsToAdd([]);
      setOpenEditGame(false);
      onTeamsChange?.();
    } catch (error) {
      setLoading(false);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao adicionar os times", {
        variant: "error",
      });
    }
  };

  return {
    setOpenEditGame,
    openEditGame,
    teamsState,
    addTeam,
    teamsToAdd,
    selectRef,
    updateSumulaAddTeams,
    setCleanTeams,
    loading,
  };
}
