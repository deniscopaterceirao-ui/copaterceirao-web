import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useRef, useState } from "react";
import { useMutation, useQuery } from "react-query";
import { Loading } from "../../../../components/loading";
import { useCategoryGameService } from "../../../../services/useCategoryGameService";
import { useChampionshipService } from "../../../../services/useChampionshipService";

export function CreateChampionship({ open, setOpen, id, onFinish }) {
  const form = {
    name: useRef(null),
    categoryGame: useRef(null),
    keyNumber: useRef(null),
    gamePerKeys: useRef(null),
    sex: useRef(null),
  };
  const [hasKeys, setHasKeys] = useState(false);
  const getFormValue = (form) => ({
    name: form.name.current.value,
    categoryId: form.categoryGame.current.value,
    keyNumber: hasKeys ? form.keyNumber.current.value : 0,
    gamePerKeys: hasKeys ? form.gamePerKeys.current.value : 0,
    sex: form.sex.current.value,
  })
  const { fetchCategoryGame } = useCategoryGameService();
  const { createChampionshp } = useChampionshipService();
  const { isLoading: isLoadingCat, data: categoryGame } = useQuery("categoryGame", fetchCategoryGame)
  const { isLoading: isLoadingCreate, isSuccess, mutate, } = useMutation(createChampionshp, {
    onSuccess: () => {
      onFinish(false)
    }
  });
  return (
    <Dialog open={open} onClose={() => setOpen && setOpen(false)}>
      <DialogTitle>
        Criar Campeonato
        <Loading status={isLoadingCat}></Loading>
      </DialogTitle>
      <DialogContent>
        <div className="flex flex-wrap items-center">
          <p>Nome</p>
          <input
            type="text"
            ref={form.name}
            className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
          />
        </div>
        <div className="flex flex-wrap items-center my-2">
          <p className="mr-4">Terá fase de grupos?</p>
          <label className="mr-4 flex items-center gap-1">
            <input
              type="radio"
              name="hasKeys"
              checked={hasKeys}
              onChange={() => setHasKeys(true)}
            />
            Sim
          </label>
          <label className="flex items-center gap-1">
            <input
              type="radio"
              name="hasKeys"
              checked={!hasKeys}
              onChange={() => setHasKeys(false)}
            />
            Não
          </label>
        </div>
        {hasKeys && (
          <>
            <div className="flex flex-wrap items-center">
              <p>Quantidade de chaves</p>
              <input
                type="number"
                min="0"
                ref={form.keyNumber}
                className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
              />
            </div>
            <div className="flex flex-wrap items-center">
              <p>Times que passam de cada chave</p>
              <input
                type="number"
                min="0"
                ref={form.gamePerKeys}
                className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
              />
            </div>
          </>
        )}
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
        <div className="flex flex-wrap w-full">
          <p>Categoria</p>
          <select
            ref={form.categoryGame}
            className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
          >
            {categoryGame.map((category) => (
              <option value={category.id}>{category.name}</option>
            ))}
          </select>
        </div>
      </DialogContent>
      <DialogActions className="text-center">
        {setOpen && (
          <button
            className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
            onClick={() => setOpen(false)}
          >
            Cancelar
          </button>
        )}
        <button
          className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
          onClick={async () => {
            await mutate(getFormValue(form));
            onFinish();
            setOpen(false);
          }}
        >
          Salvar
        </button>
      </DialogActions>
    </Dialog>
  );
}
