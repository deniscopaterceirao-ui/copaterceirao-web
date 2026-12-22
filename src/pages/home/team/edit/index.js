import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { getAllRegions } from "br_states";
import { useSnackbar } from "notistack";
import { useState } from "react";
import { useRef } from "react";
import { useMutation, useQuery } from "react-query";
import { Loading } from "../../../../components/loading";
import { useCategoryGameService } from "../../../../services/useCategoryGameService";
import { useTeamService } from "../../../../services/useTeamService";

export function EditTeams({ id, open, onFinish, championshipCategoryId }) {
  const { enqueueSnackbar } = useSnackbar();
  const form = {
    name: useRef(null),
    categoryGame: useRef(null),
    state: useRef(null),
    city: useRef(null),
    sex: useRef(null),
  };
  const getFormValue = (form) => ({
    name: form.name.current.value,
    categoryId: championshipCategoryId || form.categoryGame.current.value,
    city: form.city.current.value,
    sex: form.sex.current.value,
  })
  const [cities, setCities] = useState([])
  const { fetchCategoryGame } = useCategoryGameService();
  const { editTeam, fetchTeam, generateInviteTeamLink } = useTeamService();
  const { isLoading: isLoadingCat, data: categoryGame } = useQuery("categoryGame", fetchCategoryGame)
  const { isLoading: isLoadingStateGet, data: regions } = useQuery("regions", () => getAllRegions({ shouldReturnEntireJson: true }))
  const region = regions?.find(region => region.regionName == "Sudeste")
  const { isLoading: isLoadingCreate, isSuccess, mutate } = useMutation(editTeam, {
    onSuccess: () => {
      onFinish(false)
    }
  });
  const setFormValue = ({ name, categoryId, city, sex }) => {
    if (name, categoryId, city, sex) {
      form.name.current.value = name
      if (form.categoryGame.current) form.categoryGame.current.value = categoryId
      const state = region.states.find(reg => reg.cities.includes(city))
      form.state.current.value = state.abbreviation
      setCities(state.cities)
      form.city.current.value = state.cities[state.cities.indexOf(city)]
      form.sex.current.value = sex
    }
  }
  const { isLoading: isLoadingTeam, data: team } = useQuery(["team", open], () => fetchTeam({ id }), {
    enabled: open && Boolean(id) && regions.length > 0 && categoryGame.length > 0,
    onSuccess: (response) => {
      setFormValue(response)
    }
  })

  return (
    <Dialog open={open} onClose={() => onFinish(false)}>
      <DialogTitle>
        Editar Time
        <br />
        <Loading status={isLoadingStateGet || isLoadingCreate || isLoadingCat || isLoadingTeam}></Loading>
      </DialogTitle>
      <DialogContent>
        <button onClick={() => generateInviteTeamLink({ id })}>
          <i className="font-bold text-zinc-600">
            <u>Copiar link de convite do time</u>
          </i>
        </button>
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
            ref={form.state}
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
          {championshipCategoryId ? (
            <p className="w-full p-3 text-sm border rounded-md my-2 bg-zinc-100 text-zinc-600">
              {categoryGame?.find((c) => String(c.id) === String(championshipCategoryId))?.name ||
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
            mutate({ payload: getFormValue(form), id })
          }}
        >
          Salvar
        </button>
      </DialogActions>
    </Dialog >
  );
}
