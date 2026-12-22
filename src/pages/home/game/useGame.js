import { useEffect, useRef, useState } from "react";
import api from "../../../infra/api";
import { useSnackbar } from "notistack";
import { InsightsOutlined } from "@mui/icons-material";

export function useGame() {
  const [gameLoading, setGameLoading] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [idToDelete, setIdToDelete] = useState(0);
  const [games, setGames] = useState([]);
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const searchGame = (games, value) => {
    if (value.trim() == "") {
      return games;
    }
    return games.filter(
      (game) =>
        game.teams.find((team) =>
          team.name.toUpperCase().includes(value.toUpperCase())
        ) || game.championship.name.toUpperCase().includes(value.toUpperCase())
    );
  };
  const fetchGame = async () => {
    try {
      setGameLoading(true);
      const { data } = await api.get("/sumula");
      setGames(data);
      setGameLoading(false);
    } catch (error) {
      console.error(error);
      setGameLoading(false);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar os jogos", {
        variant: "error",
      });
    }
  };

  const deleteGame = async ({ id }) => {
    try {
      setGameLoading(true);
      await api.delete(`/sumula/${id}`);
      setGameLoading(false);
      fetchGame();
    } catch (error) {
      console.error(error);
      setGameLoading(false);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao deletar os jogos", {
        variant: "error",
      });
    }
  };

  useEffect(() => {
    fetchGame();
  }, []);

  return {
    gameLoading,
    games,
    setGames,
    deleteGame,
    openCreate,
    setOpenCreate,
    fetchGame,
    openDelete,
    setOpenDelete,
    idToDelete,
    searchGame,
    setIdToDelete,
  };
}
