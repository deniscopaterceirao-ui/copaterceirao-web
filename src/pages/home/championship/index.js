import { Dialog, DialogActions, DialogTitle } from "@mui/material";
import { Background } from "../../../components/background";
import { CreateChampionship } from "./create";
import { Header } from "../../../components/header";
import { defaultSearch, List } from "../../../components/list";
import { Loading } from "../../../components/loading";
import { page } from "./content";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useChampionshipService } from "../../../services/useChampionshipService";
import { useMutation, useQuery } from "react-query";

function Championchip() {
  const navigate = useNavigate();
  const [openCreate, setOpenCreate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [idToDelete, setIdToDelete] = useState(0);
  const { fetchChampionship, deleteChampionship } = useChampionshipService();
  const { isLoadingGet, data: championships, refetch } = useQuery("championships", fetchChampionship)
  const { isLoadingDelete, isSuccess, mutate: mutateDelete } = useMutation(deleteChampionship, {
    onSuccess: () => {
      refetch()
    }
  });
  return (
    <Background fullScreen>
      <Header
        title={
          <h3 className="text-2xl p-4 font-bold text-center">{page.title}</h3>
        }
        loading={<Loading status={isLoadingGet || isLoadingDelete}></Loading>}
        addButton={
          <button
            onClick={() => {
              setOpenCreate(true);
            }}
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
        items={championships}
        itemBuilder={(item) => 
          `#${item.id} - ${item.name}${
            item.category ? ` (${item.category.name})` : ""
          }`
        }
        onEdit={(championship) => {
          navigate("/championship?id=" + championship.id);
        }}
        onDelete={(championship) => {
          setIdToDelete(championship.id);
          setOpenDelete(true);
        }}
      />
      <CreateChampionship
        open={openCreate}
        setOpen={setOpenCreate}
        onFinish={refetch}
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
              mutateDelete({ id: idToDelete });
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

export default Championchip;
