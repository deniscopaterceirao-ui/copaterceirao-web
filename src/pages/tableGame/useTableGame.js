import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../infra/api";
import { useSnackbar } from "notistack";

export function useTableGame() {
  const [loading, setLoading] = useState(false);
  const [tableGames, setTableGames] = useState([]);
  const [columnTableGame, setColumnTableGame] = useState([
    { align: "center", field: "id", headerName: "Id", minWidth: 20 },
    {
      field: "nameTeam",
      headerName: "Nome do time",
      minWidth: 400,
      resizable: true,
    },
    {
      align: "center",
      field: "point",
      headerName: "Pontuação do campeonato",
      type: "number",
      minWidth: 20,
    },
    {
      align: "center",
      field: "game",
      headerName: "Jogos",
      type: "number",
      minWidth: 20,
    },
    {
      align: "center",
      field: "victorys",
      headerName: "Vitórias",
      type: "number",
      minWidth: 20,
    },
    {
      align: "center",
      field: "ties",
      headerName: "Empates",
      type: "number",
      minWidth: 20,
    },
    {
      align: "center",
      field: "defeats",
      headerName: "Derrotas",
      type: "number",
      minWidth: 20,
    },
    {
      align: "center",
      field: "pointsDoIt",
      headerName: "Gols Feitos",
      type: "number",
      minWidth: 20,
    },
    {
      align: "center",
      field: "pointsDontDoIt",
      headerName: "Gols Sofridos",
      type: "number",
      minWidth: 20,
    },
    {
      align: "center",
      field: "balancePoints",
      headerName: "Saldo de gols",
      type: "number",
      minWidth: 20,
    },
    {
      align: "center",
      field: "key",
      headerName: "Chave",
      minWidth: 20,
    },
  ]);
  const [artillery, setArtillery] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const { enqueueSnackbar } = useSnackbar();

  const fetchTableGames = async (groupByKey) => {
    try {
      setTableGames([]);
      setLoading(true);
      const { data } = await api.get(
        `/team/${searchParams.get("id")}/relatory${
          groupByKey ? `?groupByKey=true` : ""
        }`
      );
      setLoading(false);
      setTableGames(data);
      return;
    } catch (error) {
      console.error(error);
      setLoading(false);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao editar o jogador", {
        variant: "error",
      });
    }
  };

  const fetchArtillery = async () => {
    try {
      setLoading(true);
      // const { data } = await api.get(
      //   `/user/${searchParams.get("id")}/artillery`
      // );
      setLoading(false);
      // setArtillery(data);
      return;
    } catch (error) {
      console.error(error);
      setLoading(false);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao editar o jogador", {
        variant: "error",
      });
    }
  };

  const buildColumns = (withoutKeys) => {
    const columns = [
      { align: "center", field: "id", headerName: "Id", minWidth: 20 },
      {
        field: "nameTeam",
        headerName: "Nome do time",
        minWidth: 400,
        resizable: true,
      },
      {
        align: "center",
        field: "point",
        headerName: "Pontuação do campeonato",
        type: "number",
        minWidth: 20,
      },
      {
        align: "center",
        field: "game",
        headerName: "Jogos",
        type: "number",
        minWidth: 20,
      },
      {
        align: "center",
        field: "victorys",
        headerName: "Vitórias",
        type: "number",
        minWidth: 20,
      },
      {
        align: "center",
        field: "ties",
        headerName: "Empates",
        type: "number",
        minWidth: 20,
      },
      {
        align: "center",
        field: "defeats",
        headerName: "Derrotas",
        type: "number",
        minWidth: 20,
      },
      {
        align: "center",
        field: "pointsDoIt",
        headerName: "Gols Feitos",
        type: "number",
        minWidth: 20,
      },
      {
        align: "center",
        field: "pointsDontDoIt",
        headerName: "Gols Sofridos",
        type: "number",
        minWidth: 20,
      },
      {
        align: "center",
        field: "balancePoints",
        headerName: "Saldo de gols",
        type: "number",
        minWidth: 20,
      },
      {
        align: "center",
        field: "key",
        headerName: "Chave",
        minWidth: 20,
      },
    ];
    return withoutKeys
      ? columns.filter((column) => column.field != "key")
      : columns;
  };

  useEffect(() => {
    fetchTableGames(true);
    fetchArtillery();
  }, []);

  return {
    loading,
    fetchTableGames,
    tableGames,
    setTableGames,
    artillery,
    columnTableGame,
    setColumnTableGame,
    buildColumns,
  };
}
