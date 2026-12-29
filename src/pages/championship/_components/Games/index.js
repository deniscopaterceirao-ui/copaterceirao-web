import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { Loading } from "../../../../components/loading";
import { useGames } from "./useGames";

function TeamChip({ team }) {
  const paid = team.payedIntegration;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold ${
        paid ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-700"
      }`}
    >
      {!paid && (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      )}
      {team.name}
    </span>
  );
}

function Versus({ items, render }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((item, i) => (
        <span key={item.id ?? i} className="flex items-center gap-2">
          {render(item)}
          {i < items.length - 1 && (
            <span className="text-xs font-bold text-zinc-400">X</span>
          )}
        </span>
      ))}
    </div>
  );
}

export function Games({ game, started, teams, onTeamsChange }) {
  const {
    setOpenEditGame,
    openEditGame,
    teamsState,
    teamsToAdd,
    addTeam,
    selectRef,
    updateSumulaAddTeams,
    setCleanTeams,
    loading,
  } = useGames({
    gameId: game.id,
    teams: game.teams ? [...game.teams] : [],
    onTeamsChange,
  });

  return (
    <div className="my-2 flex flex-wrap items-center gap-2 rounded-lg border border-zinc-200 bg-white p-3">
      <span className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-bold text-zinc-600">
        Jogo #{game.id}
      </span>

      {teamsState && teamsState.length > 0 ? (
        <Versus items={teamsState} render={(team) => <TeamChip team={team} />} />
      ) : (
        <span className="text-sm italic text-zinc-400">
          Nenhum time definido
        </span>
      )}

      {!started && (
        <button
          onClick={() => setOpenEditGame(true)}
          aria-label="Editar times"
          className="ml-auto flex h-9 w-9 items-center justify-center rounded-lg text-green-600 hover:bg-green-50 active:bg-green-100"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            />
          </svg>
        </button>
      )}

      <Dialog
        open={openEditGame}
        onClose={() => setOpenEditGame(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">
              Editar times · Jogo #{game.id}
            </span>
            <Loading status={loading} />
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="flex flex-col gap-5 pt-1">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Confronto
              </p>
              {teamsToAdd && teamsToAdd.length > 0 ? (
                <Versus
                  items={teamsToAdd}
                  render={(team) => (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                      {team.name}
                    </span>
                  )}
                />
              ) : (
                <p className="text-sm italic text-zinc-400">
                  Nenhum time selecionado
                </p>
              )}
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Adicionar time
              </p>
              <div className="flex items-center gap-2">
                <select
                  ref={selectRef}
                  className="flex-1 rounded-md border border-zinc-300 p-3 text-sm focus:outline-none focus:ring-1 focus:ring-green-600"
                >
                  {teams
                    .filter((team) => team.name)
                    .map((team) => (
                      <option key={team.id} value={team.id}>
                        {team.name}
                      </option>
                    ))}
                </select>
                <button
                  onClick={() => addTeam()}
                  aria-label="Adicionar time"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-green-500 text-white hover:bg-green-600 active:bg-green-700"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <div className="flex w-full flex-wrap justify-end gap-2 px-2 pb-2">
            <button
              className="rounded-lg bg-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-300 active:bg-zinc-400"
              onClick={() => setOpenEditGame(false)}
            >
              Cancelar
            </button>
            <button
              className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 active:bg-red-700"
              onClick={() => setCleanTeams(false)}
            >
              Limpar
            </button>
            <button
              className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600 active:bg-green-700"
              onClick={updateSumulaAddTeams}
            >
              Salvar
            </button>
          </div>
        </DialogActions>
      </Dialog>
    </div>
  );
}
