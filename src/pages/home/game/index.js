import { Dialog, DialogActions, DialogTitle } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Background } from "../../../components/background";
import { Header } from "../../../components/header";
import { List } from "../../../components/list";
import { Loading } from "../../../components/loading";
import { useGame } from "./useGame";

function Game() {
  const navigate = useNavigate();
  const {
    gameLoading,
    games,
    setGames,
    deleteGame,
    setOpenDelete,
    openDelete,
    idToDelete,
    setIdToDelete,
    searchGame,
  } = useGame();
  return (
    <Background fullScreen>
      <Header
        title={
          <>
            <h3 className="text-2xl p-4 font-bold text-center">Jogos</h3>
            <h5 className="text-md p-4 text-center">
              <i>
                Lembrete: somente jogos de campeonatos iniciados irão aparecer
              </i>
            </h5>
          </>
        }
        loading={<Loading status={gameLoading}></Loading>}
      />
      <List
        onSearch={(items, searchValue) => searchGame(items, searchValue)}
        items={games}
        itemBuilder={(game) => (
          <div className="flex flex-wrap w-full justify-start">
            #{game.id}&nbsp;
            {game.teams.length > 0 ? (
              game.teams.map((team, i) => (
                <div className="flex">
                  <div>{team.name}</div>
                  <div>
                    {game.teams.length - 1 != i ? (
                      <div>&nbsp;&nbsp;&nbsp;X&nbsp;&nbsp;&nbsp;</div>
                    ) : (
                      <div>&nbsp;&nbsp;&nbsp;-&nbsp;&nbsp;&nbsp;</div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div>
                <i>Sem Times &nbsp;&nbsp;&nbsp;-&nbsp;&nbsp;&nbsp;</i>
              </div>
            )}
            <div>{game.championship.name}</div>
          </div>
        )}
        onEdit={(game) => {
          navigate("/game?id=" + game.id);
        }}
        onDelete={(game) => {
          setIdToDelete(game.id);
          setOpenDelete(true);
        }}
      />
      <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogTitle>Deseja mesmo deletar esse campeonato??</DialogTitle>
        <DialogActions className="text-center">
          <button
            className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
            onClick={() => setOpenDelete(false)}
          >
            Não
          </button>
          <button
            className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
            onClick={() => {
              deleteGame({ id: idToDelete });
              setOpenDelete(false);
            }}
          >
            Sim
          </button>
        </DialogActions>
      </Dialog>
    </Background>
  );
}

export default Game;
