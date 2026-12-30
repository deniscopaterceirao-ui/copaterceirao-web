import { useSnackbar } from "notistack";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../../infra/api";
import Socket, { useSumulaRoom } from "../../infra/socket";

export function useGame() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [openQrCode, setOpenQrCode] = useState(false);
  const [game, setGame] = useState({});
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const { on, emit } = Socket();
  useSumulaRoom(searchParams.get("id"));
  const updateSumula = async (payload) => {
    try {
      setLoading(true);
      await api.put(`sumula/${searchParams.get("id")}`, payload);
      emit("refresh", { sumulaId: searchParams.get("id") });
    } catch (error) {
      enqueueSnackbar("Na trave!! Ocorreu um editar a sumula", {
        variant: "error",
      });
    }
  };

  const mapMessages = {
    maxFaultsPerTeam: "Opa, lance livre!! o time {resp} excedeu as faltas",
    maxFaultsPerPlayer: "Opa, lance livre!! o jogador {resp} excedeu as faltas",
  };

  const readQrCode = async (result) => {
    try {
      if (result && !loading) {
        setLoading(true);
        await api.post(`sumula/${searchParams.get("id")}/player-in-match`, {
          playerId: result.data,
        });
        emit("refresh", { sumulaId: searchParams.get("id") });
        setOpenQrCode(false);
      }
    } catch (e) {
      setLoading(false);
      setOpenQrCode(false);
      const errorMessage = {
        PLAYERNOTINTEAM:
          "Na trave!!, jogador não pertence a nenhum time deste jogo",
        MAXINFRACTIONS:
          "Na trave!!, esse jogador está com o máximo de infrações",
        PLAYERINMATCH: "Na trave!!, esse jogador já está nesse jogo",
      };
      enqueueSnackbar(
        errorMessage[e.message.split(": ")[1]] ||
          "Na trave!! Ocorreu um erro ao ler o QR Code",
        {
          variant: "error",
        }
      );
    }
  };

  const deleteStatus = async ({ id: statusId }) => {
    try {
      setLoading(true);
      await api.delete(
        `sumula/${searchParams.get("id")}/status-game/${statusId}`
      );
      emit("refresh", { sumulaId: searchParams.get("id") });
      setOpenQrCode(false);
    } catch (e) {
      enqueueSnackbar(
        "Na trave!! Ocorreu um erro ao adicionar o jogador no jogo",
        {
          variant: "error",
        }
      );
    }
  };

  const addInteraction = async (type, { playerInMatchId, id, teamId }) => {
    const routesAndData = {
      faults: {
        path: "faulting",
        body: {
          teamId,
          playerInMatchId,
          data: {
            fault: 1,
          },
          period: game.actualPeriod,
        },
      },
      infractions: {
        path: "faulting",
        body: {
          teamId,
          playerInMatchId,
          data: {
            fault: 1,
          },
          period: game.actualPeriod,
          makePerpetue: true,
          playerId: id,
        },
      },
      points: {
        path: "pointing",
        body: {
          teamId,
          playerInMatchId,
          data: {
            point: 1,
          },
          period: game.actualPeriod,
        },
      },
    };
    try {
      setLoading(true);
      await api.post(
        `sumula/${searchParams.get("id")}/${routesAndData[type].path}`,
        routesAndData[type].body
      );
      emit("refresh", { sumulaId: searchParams.get("id") });
    } catch (e) {
      enqueueSnackbar("Na trave!! Ocorreu um erro registrar uma ação no jogo", {
        variant: "error",
      });
    }
  };

  on("sync:" + searchParams.get("id"), (gameStats) => {
    setLoading(false);
    setGame(gameStats);
  });

  on("alert:" + searchParams.get("id"), (message) => {
    message.forEach((msg) => {
      enqueueSnackbar(mapMessages[msg.type].replace("{resp}", msg.resp), {
        variant: "warning",
      });
    });
  });

  useEffect(() => {
    if (navigator.getUserMedia) {
      navigator.getUserMedia(
        {
          video: true,
        },
        function (localMediaStream) {},
        function (err) {
          alert(
            "The following error occurred when trying to access the camera: " +
              err
          );
        }
      );
    } else {
      alert("Sorry, browser does not support camera access");
    }
    if (!searchParams.get("id")) {
      navigate("/");
    }
    const getGame = async () => {
      const { data: game } = await api.get(`sumula/${searchParams.get("id")}`);
      console.log(game);
      setGame(game);
    };
    if (Object.keys(game).length === 0) {
      getGame();
    }
  }, []);

  return {
    loading,
    game,
    readQrCode,
    setOpenQrCode,
    openQrCode,
    addInteraction,
    deleteStatus,
    updateSumula,
  };
}
