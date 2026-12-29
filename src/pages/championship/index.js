import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Background } from "../../components/background";
import { BackgroundContent } from "../../components/backgroundContent";
import { Header } from "../../components/header";
import { Loading } from "../../components/loading";
import { page, teamLabel } from "./content";
import { Games } from "./_components/Games";
import { Keys } from "./_components/Keys";
import { Teams } from "./_components/Teams";
import { useChampionship } from "./useChampionship";

export function Championship() {
  const {
    loading,
    setPayloadEdit,
    payload,
    payloadEdit,
    updateChampionshp,
    startChampionship,
    openStartChampionship,
    setOpenStartChampionship,
    resetChampionship,
    openResetChampionship,
    setOpenResetChampionship,
    teams,
    enrolledTeams,
    loadingTeams,
    savingTeam,
    toggleTeam,
    fetchChampionship,
  } = useChampionship();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const looseSumulas =
    payload.sumulas?.filter((sumula) => sumula.championshipKeysId == null) || [];
  const hasBracket =
    (payload.championshipKeys?.length || 0) > 0 || looseSumulas.length > 0;

  return (
    <Background fullScreen height="auto">
      <Header
        back={true}
        title={
          <h3 className="text-2xl p-4 font-bold text-center">Campeonato</h3>
        }
        loading={<Loading status={loading}></Loading>}
        addButton={
          <button
            onClick={() => {
              navigate(`/table-game?id=${searchParams.get("id")}`);
            }}
            className="flex flex-col items-center direction-column rounded-xl bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="#ffffff"
              class="w-6 h-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M12 10.875v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125M13.125 12h7.5m-7.5 0c-.621 0-1.125.504-1.125 1.125M20.625 12c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h7.5M12 14.625v-1.5m0 1.5c0 .621-.504 1.125-1.125 1.125M12 14.625c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m0 1.5v-1.5m0 0c0-.621.504-1.125 1.125-1.125m0 0h7.5"
              />
            </svg>
          </button>
        }
      />
      <BackgroundContent fullScreen>
        <div className="flex flex-wrap gap-3">
          {!payload.started && (
            <button
              className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
              onClick={() => {
                updateChampionshp(searchParams.get("id"));
              }}
            >
              {page.updateChampionshipConfirm}
            </button>
          )}
          {!payload.started && (
            <button
              className="flex items-center gap-2 rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
              onClick={() => {
                setOpenStartChampionship(true);
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clip-rule="evenodd"
                />
              </svg>
              Iniciar
            </button>
          )}
          {payload.started && (
            <button
              className="rounded-xl text-white bg-red-500 hover:bg-red-600 active:bg-red-700 p-3"
              onClick={() => {
                setOpenResetChampionship(true);
              }}
            >
              Limpar campeonato
            </button>
          )}
        </div>

        {payload.category && (
          <div className="my-4">
            <p>{page.titleCategory}</p>
            <p className="font-bold">{payload.category.name}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center">
          <p>Nome</p>
          <input
            type="text"
            onChange={(e) => {
              setPayloadEdit((prev) => ({
                ...prev,
                name: e.target.value,
              }));
            }}
            value={payloadEdit.name || ""}
            placeholder={page.nameChampionshp}
            className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
          />
        </div>

        {!payload.started && (
          <>
            <div className="flex flex-wrap items-center my-2">
              <p className="mr-4">Terá fase de grupos?</p>
              <label className="mr-4 flex items-center gap-1">
                <input
                  type="radio"
                  name="editHasKeys"
                  checked={Boolean(payloadEdit.hasKeys)}
                  onChange={() =>
                    setPayloadEdit((prev) => ({ ...prev, hasKeys: true }))
                  }
                />
                Sim
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                  name="editHasKeys"
                  checked={!payloadEdit.hasKeys}
                  onChange={() =>
                    setPayloadEdit((prev) => ({
                      ...prev,
                      hasKeys: false,
                      keyNumber: 0,
                      gamePerKeys: 0,
                    }))
                  }
                />
                Não
              </label>
            </div>
            {payloadEdit.hasKeys && (
              <>
                <div className="flex flex-wrap items-center">
                  <p>Quantidade de chaves</p>
                  <input
                    type="number"
                    min="0"
                    value={payloadEdit.keyNumber ?? ""}
                    onChange={(e) =>
                      setPayloadEdit((prev) => ({
                        ...prev,
                        keyNumber: e.target.value,
                      }))
                    }
                    className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
                  />
                </div>
                <div className="flex flex-wrap items-center">
                  <p>Times que passam de cada chave</p>
                  <input
                    type="number"
                    min="0"
                    value={payloadEdit.gamePerKeys ?? ""}
                    onChange={(e) =>
                      setPayloadEdit((prev) => ({
                        ...prev,
                        gamePerKeys: e.target.value,
                      }))
                    }
                    className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
                  />
                </div>
              </>
            )}
          </>
        )}

        <Teams
          teams={payload.started ? enrolledTeams : teams}
          enrolledCount={enrolledTeams.length}
          locked={Boolean(payload.started)}
          loading={loadingTeams}
          saving={savingTeam}
          onToggle={toggleTeam}
        />

        {hasBracket && (
          <div className="mt-6 border-t pt-4">
            <Keys
              championshipKeys={payload.championshipKeys}
              teams={teams}
              onTeamsChange={fetchChampionship}
            />
            {looseSumulas.length > 0 && (
              <>
                <p className="mt-4 mb-1 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Fase de enfrentamento
                </p>
                {looseSumulas.map((sumula) => (
                  <Games key={sumula.id} game={sumula} teams={teams} />
                ))}
              </>
            )}
          </div>
        )}
      </BackgroundContent>
      <Dialog
        open={openStartChampionship}
        onClose={() => {
          setOpenStartChampionship(false);
        }}
      >
        <DialogTitle>{page.startChampionshipDialog}</DialogTitle>
        <DialogContent>
          <p>{page.startChampionshipDialogContent}</p>
          <p className="mt-4 font-bold">
            {enrolledTeams.length >= 2
              ? `${enrolledTeams.length} times vão jogar:`
              : page.teamsMinimum}
          </p>
          <ul className="list-disc pl-5">
            {enrolledTeams.map((team) => (
              <li key={team.id}>{teamLabel(team)}</li>
            ))}
          </ul>
        </DialogContent>
        <DialogActions className="text-center">
          <button
            className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
            onClick={() => {
              setOpenStartChampionship(false);
            }}
          >
            {page.cancelStart}
          </button>
          <button
            className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3 disabled:opacity-50"
            disabled={enrolledTeams.length < 2}
            onClick={() => {
              startChampionship(searchParams.get("id"));
            }}
          >
            {page.confirmStart}
          </button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={openResetChampionship}
        onClose={() => {
          setOpenResetChampionship(false);
        }}
      >
        <DialogTitle>Limpar campeonato?</DialogTitle>
        <DialogContent>
          Isso remove todos os jogos, lançamentos e chaves gerados, e volta o
          campeonato para "não iniciado". Os times inscritos continuam. Deseja
          continuar?
        </DialogContent>
        <DialogActions className="text-center">
          <button
            className="rounded-xl text-white bg-zinc-500 hover:bg-zinc-600 active:bg-zinc-700 p-3"
            onClick={() => {
              setOpenResetChampionship(false);
            }}
          >
            Cancelar
          </button>
          <button
            className="rounded-xl text-white bg-red-500 hover:bg-red-600 active:bg-red-700 p-3"
            onClick={() => {
              resetChampionship(searchParams.get("id"));
            }}
          >
            Limpar
          </button>
        </DialogActions>
      </Dialog>
    </Background>
  );
}
