import { Dialog, DialogActions, DialogTitle } from "@mui/material";
import { useEffect, useState } from "react";
import { useMutation, useQueries, useQuery } from "react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Background } from "../../../components/background";
import { Header } from "../../../components/header";
import { defaultSearch, List } from "../../../components/list";
import { Loading } from "../../../components/loading";
import { useUserService } from "../../../services/useUserService";
import { useTeamService } from "../../../services/useTeamService";
import { useChampionshipService } from "../../../services/useChampionshipService";
import { CreateTeams } from "../../home/team/create";
import { EditTeams } from "../../home/team/edit";

export default function CoachChampionship() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const championshipId = searchParams.get("id");

  const { getUser } = useUserService();
  const { fetchOneChampionship } = useChampionshipService();
  const { fetchTeamsByChampionship, fetchTeam, deleteTeam } = useTeamService();

  const [openCreate, setOpenCreate] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const { isLoading: isLoadingUser, data: user } = useQuery("coach", getUser);
  const { isLoading: isLoadingChamp, data: championship } = useQuery(
    ["coachChampionship", championshipId],
    () => fetchOneChampionship({ id: championshipId }),
    { enabled: Boolean(championshipId) }
  );
  const {
    isLoading: isLoadingTeams,
    data: teams,
    refetch,
  } = useQuery(
    ["championshipTeams", championshipId],
    () => fetchTeamsByChampionship({ championshipId }),
    { enabled: Boolean(championshipId) }
  );
  const teamDetailsQueries = useQueries(
    (Array.isArray(teams) ? teams : []).map((team) => ({
      queryKey: ["teamDetail", team.id],
      queryFn: () => fetchTeam({ id: team.id, withoutErrorAlert: true }),
    }))
  );
  const playersByTeam = teamDetailsQueries.reduce((acc, query) => {
    if (query.data?.id) acc[query.data.id] = query.data.players || [];
    return acc;
  }, {});
  const { isLoading: isLoadingDelete, mutate: mutateDelete } = useMutation(
    deleteTeam,
    { onSuccess: () => refetch() }
  );

  useEffect(() => {
    if (!championshipId) {
      navigate("/coach");
      return;
    }
    if (user?.role && user?.role !== "coach") navigate("/");
  }, [championshipId, user, navigate]);

  return (
    <Background fullScreen>
      <Header
        back={true}
        title={
          <h3 className="text-2xl p-4 font-bold text-center">
            {championship?.name || "Campeonato"}
          </h3>
        }
        loading={
          <Loading
            status={
              isLoadingUser ||
              isLoadingChamp ||
              isLoadingTeams ||
              isLoadingDelete
            }
          />
        }
        addButton={
          <button
            onClick={() => setOpenCreate(true)}
            className="flex flex-col items-center direction-column rounded-xl bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
          </button>
        }
      />

      <List
        onSearch={(items, searchValue) => defaultSearch(items, searchValue)}
        items={teams}
        itemBuilder={(team) => {
          const players = playersByTeam[team.id];
          return (
            <div className="flex flex-col">
              <span>{`#${team.id} - ${team.name}`}</span>
              <div className="font-normal text-sm mt-1">
                {!players ? (
                  <i>Carregando jogadores...</i>
                ) : players.length === 0 ? (
                  <i>Nenhum jogador no time</i>
                ) : (
                  <ul className="list-disc pl-5">
                    {players.map((player) => (
                      <li key={player.id}>{player.name}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          );
        }}
        onEdit={(team) => {
          setEditId(team.id);
          setOpenEdit(true);
        }}
        onDelete={(team) => {
          setDeleteId(team.id);
          setOpenDelete(true);
        }}
      />

      <CreateTeams
        open={openCreate}
        championshipId={championshipId}
        categoryId={championship?.categoryId}
        onFinish={(value) => {
          refetch();
          setOpenCreate(value);
        }}
      />
      <EditTeams
        open={openEdit}
        id={editId}
        championshipCategoryId={championship?.categoryId}
        onFinish={(value) => {
          refetch();
          teamDetailsQueries.forEach((query) => query.refetch());
          setOpenEdit(value);
        }}
      />

      <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogTitle>Deseja mesmo remover esse time??</DialogTitle>
        <DialogActions className="text-center">
          <button
            className="rounded-xl text-white bg-zinc-500 hover:bg-zinc-600 active:bg-zinc-700 p-3"
            onClick={() => setOpenDelete(false)}
          >
            Não
          </button>
          <button
            className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
            onClick={() => {
              mutateDelete({ id: deleteId });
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
