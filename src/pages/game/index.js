import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useSearchParams } from "react-router-dom";
import { Background } from "../../components/background";
import { Header } from "../../components/header";
import { List } from "../../components/list";
import { Loading } from "../../components/loading";
import { useGame } from "./useGame";
import QrReader from "react-web-qr-reader";
import { PlayerAction } from "./_components/PlayerAction";
import { Player } from "./_components/Player";

export function Game() {
  const {
    loading,
    game,
    readQrCode,
    setOpenQrCode,
    openQrCode,
    addInteraction,
    deleteStatus,
    updateSumula,
  } = useGame();

  return (
    <div
      className="bg-gray-100 min-h-screen"
    >
      <Background height="auto" minHeight="100vh">
        <div className="items-center align-center">
          <div className="flex">
            <Header
              title={
                <>
                  <div className="flex justify-between">
                    <h3 className="text-2xl p-1 text-center">
                      SUMULA: #{game.id}
                    </h3>
                  </div>
                </>
              }
              loading={<Loading status={loading}></Loading>}
              back={true}
              addButton={
                <button
                  onClick={() => setOpenQrCode(true)}
                  className="flex flex-col items-center direction-column rounded-xl bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="white"
                    class="w-6 h-6"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z"
                    />
                  </svg>
                </button>
              }
            />
          </div>
          <div className="text-center">
            {game.teams &&
              game.teams
                .map((team) => `${team.name} (${team.points || 0})`)
                .join(" X ")}
          </div>
          <hr />
          <p>Tempos:</p>
          <div className="flex items-center">
            {Array.from(
              { length: game.championship?.category?.maxPeriod },
              (_, i) => i + 1
            ).map((item) => (
              <div
                onClick={() => {
                  updateSumula({ actualPeriod: item });
                }}
                className="items-center flex rounded-md"
              >
                <div
                  className={`flex text-white text-center mx-2 justify-center ${
                    item == game.actualPeriod
                      ? "bg-green-500"
                      : "hover:bg-gray-700 active:bg-gray-800 bg-gray-500"
                  } w-10 h-10 items-center direction-column rounded-xl`}
                >
                  {item}º
                </div>
              </div>
            ))}
          </div>
          <div className="m-1 grid xl:grid-cols-3 lg:grid-cols-4 grid-cols-1 gap-4">
            <div className="xl:col-span-1 lg:col-span-4">
              {game.teams &&
                game.teams
                  .sort((teamA, teamB) => teamA.teamId - teamB.teamId)
                  .map((team) => (
                    <div>
                      <p className="text-start font-bold">{team.name}</p>
                      <List
                        items={game.players
                          .filter((player) => player.teamId === team.id)
                          .sort((playerA, playerB) => playerA.id - playerB.id)}
                        itemBuilder={(player) => (
                          <Player player={player} onAdd={addInteraction} />
                        )}
                        createItemColor={(player) => {
                          return {
                            normal: player.playerInMatchId
                              ? "bg-green-500"
                              : "bg-gray-500",
                            hover: player.playerInMatchId
                              ? "hover:bg-green-600"
                              : "hover:bg-gray-500",
                          };
                        }}
                      />
                    </div>
                  ))}
            </div>
            <div className="xl:col-span-1 text-center lg:col-span-2">
              <p className="text-center font-bold">Resultados:</p>
              {game.periods
                ?.sort((periodA, periodB) => periodA.period - periodB.period)
                .map((period, index) => (
                  <>
                    {period.period}º Tempo
                    {period.teams.map((team) => (
                      <p>
                        {team.name} (pontos: {team.points} | faultas:{" "}
                        {team.faults})
                      </p>
                    ))}
                    <hr />
                  </>
                ))}
            </div>
            <div className="xl:col-span-1 lg:col-span-2 h-full">
              <p className="text-center font-bold">Lances:</p>
              <div className="overflow-y-auto" style={{ height: "60vh" }}>
                {game.statusGame && (
                  <List
                    items={game.statusGame.sort(
                      (statusA, statusB) => statusA.period - statusB.period
                    )}
                    itemBuilder={(status) => (
                      <div className="flex items-center">
                        <b>{status.period}</b>º
                        <small>
                          <p className="font-light ml-2 text-black">
                            Jogador(a) {status.playerInMatch.player.name} do{" "}
                            {status.team.name}
                            {status.point == 1 ? " pontuou!! " : " fez falta "}
                          </p>
                        </small>
                      </div>
                    )}
                    createItemColor={() => {
                      return {
                        normal: "bg-gray-300",
                      };
                    }}
                    onDelete={(status) => {
                      deleteStatus(status);
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </Background>
      <Dialog
        open={openQrCode}
        onClose={() => {
          setOpenQrCode(false);
        }}
      >
        <DialogTitle>
          {openQrCode && !loading && (
            <QrReader
              delay={2000}
              facingMode={"environment"}
              onScan={readQrCode}
              style={{ width: "300px", height: "300px" }}
            />
          )}
        </DialogTitle>
      </Dialog>
      <Dialog open={loading}>
        <DialogTitle>
          <Loading status={true} />
        </DialogTitle>
      </Dialog>
    </div>
  );
}
