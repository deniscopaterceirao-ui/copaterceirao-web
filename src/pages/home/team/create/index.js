import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { getAllRegions } from "br_states";
import { useRef } from "react";
import { useState } from "react";
import { useMutation, useQuery } from "react-query";
import { Loading } from "../../../../components/loading";
import { useCategoryGameService } from "../../../../services/useCategoryGameService";
import { useTeamService } from "../../../../services/useTeamService";

export function CreateTeams({ open, onFinish, championshipId, categoryId }) {
  const form = {
    name: useRef(null),
    categoryGame: useRef(null),
    city: useRef(null),
    sex: useRef(null),
  };
  const getFormValue = (form) => ({
    name: form.name.current.value,
    categoryId: championshipId ? categoryId : form.categoryGame.current.value,
    city: form.city.current.value,
    sex: form.sex.current.value,
    ...(championshipId ? { championshipId } : {}),
  })
  const [cities, setCities] = useState([])
  const { createTeam } = useTeamService();
  const { fetchCategoryGame } = useCategoryGameService();
  const { isLoading: isLoadingCat, data: categoryGame } = useQuery("categoryGame", fetchCategoryGame)
  const { isLoading: isLoadingStateGet, data: regions } = useQuery("regions", () => getAllRegions({ shouldReturnEntireJson: true }))
  const region = regions?.find(region => region.regionName == "Sudeste")
  const { isLoading: isLoadingCreate, isSuccess, mutate, } = useMutation(createTeam, {
    onSuccess: () => {
      onFinish(false)
    }
  });

  return (
    <Dialog open={open} onClose={() => onFinish(false)}>
      <DialogTitle>
        Criar Time
        <br />
        <Loading status={isLoadingStateGet || isLoadingCreate || isLoadingCat}></Loading>
      </DialogTitle>
      <DialogContent>
        <div className="flex flex-wrap items-center">
          <p className="mr-4">Nome:</p>
          <input
            type="text"
            ref={form.name}
            className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
          />
        </div>
        <div className="flex flex-wrap items-center">
          <p className="mr-4">Sexo:</p>
          <select
            ref={form.sex}
            className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
          >
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
            <option value="X">Misto</option>
          </select>
        </div>
        <div className="flex flex-wrap items-center">
          <p className="mr-4">Estado:</p>
          <select
            className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            onChange={(e) => {
              if (!region || !e.target.value) return
              const citiesByState = region.states.find(state => state.abbreviation == e.target.value)
              setCities(citiesByState.cities)
            }}
          >
            <option></option>
            {region?.states && region?.states.map((state) => <option value={state.abbreviation}>{state.state}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap items-center">
          <p className="mr-4">Cidade:</p>
          <select
            ref={form.city}
            className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
          >
            {cities.map((city) => <option value={city}>{city}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap items-center">
          <p className="mr-4">Categoria:</p>
          {championshipId ? (
            <p className="w-full p-3 text-sm border rounded-md my-2 bg-zinc-100 text-zinc-600">
              {categoryGame?.find((c) => String(c.id) === String(categoryId))?.name ||
                "categoria do campeonato"}
            </p>
          ) : (
            <select
              ref={form.categoryGame}
              className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            >
              {categoryGame?.map((categoryGame) => <option value={categoryGame.id}>{categoryGame.name}</option>)}
            </select>
          )}
        </div>
        <hr />
      </DialogContent>
      <DialogActions className="text-center">
        {
          <button
            className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
            onClick={() => onFinish(false)}
          >
            Cancelar
          </button>
        }
        <button
          className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
          onClick={() => {
            mutate(getFormValue(form))
          }}
        >
          Salvar
        </button>
      </DialogActions>
    </Dialog >
  );
}
