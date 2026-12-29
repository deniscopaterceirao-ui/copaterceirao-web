import { Dialog, DialogActions, DialogTitle } from "@mui/material";
import { Background } from "../../../components/background";
import { Header } from "../../../components/header";
import { defaultSearch, List } from "../../../components/list";
import { Loading } from "../../../components/loading";
import { useMutation, useQuery } from "react-query";
import { EditTeams } from "./edit";
import { useState } from "react";
import { useTeamService } from "../../../services/useTeamService";

function Team() {
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editId, setEditId] = useState(null);
  const { fetchTeams, deleteTeam } = useTeamService();
  const { isLoadingGet, data: teams, refetch } = useQuery("teams", fetchTeams)
  const { isLoadingDelete, isSuccess, mutate: mutateDelete } = useMutation(deleteTeam, {
    onSuccess: () => {
      refetch()
    }
  });
  
  return (
    <Background fullScreen>
      <Header
        title={
          <h3 className="text-2xl p-4 font-bold text-center">Times</h3>
        }
        loading={
          <Loading status={isLoadingGet || isLoadingDelete}></Loading>
        }
      />
      <List
        onSearch={(items, searchValue) => defaultSearch(items, searchValue)}
        items={teams}
        itemBuilder={(team) =>
          team.name ? (
            `#${team.id} - ${team.name}${
              team.category ? ` (${team.category.name})` : ""
            }`
          ) : (
            <i>#{team.id} - Informações pendentes</i>
          )
        }
        createItemColor={(team) => {
          return (
            !team.name && {
              hover: "hover:bg-orange-500",
              active: "active:bg-orange-600",
              normal: "bg-orange-400",
            }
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

      <EditTeams
        open={openEdit}
        onFinish={(value) => {
          refetch()
          setOpenEdit(value)
        }}
        id={editId}
      />

      <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogTitle>Deseja mesmo deletar esse time??</DialogTitle>
        <DialogActions className="text-center">
          <button
            className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
            onClick={() => setOpenDelete(false)}
          >
            Não
          </button>
          <button
            className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
            onClick={async () => {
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

export default Team;
