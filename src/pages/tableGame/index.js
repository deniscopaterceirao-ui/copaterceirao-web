import { Background } from "../../components/background";
import { Header } from "../../components/header";
import { Loading } from "../../components/loading";
import { useTableGame } from "./useTableGame";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { Slide, Switch } from "@mui/material";
import { memo, useMemo } from "react";

export function TableGame() {
  const {
    loading,
    tableGames,
    fetchTableGames,
    columnTableGame,
    setColumnTableGame,
    buildColumns,
  } = useTableGame();
  const Table = useMemo(
    (props) => (
      <DataGrid
        rows={tableGames}
        autoHeight
        components={{ Toolbar: GridToolbar }}
        VerticalContentAlignment="Center"
        HorizontalContentAlignment="Center"
        columns={columnTableGame}
        rowsPerPageOptions={[5]}
      />
    ),
    [columnTableGame, tableGames]
  );
  return (
    <Background fullScreen>
      <Header
        title={
          <div className="flex items-center">
            <h3 className="text-2xl p-4 font-bold text-center">
              Tabela do Campeonato
            </h3>
            <div>
              Agrupar por chaves
              <Switch
                defaultChecked
                onChange={(e) => {
                  setColumnTableGame(buildColumns(!e.target.checked));
                  fetchTableGames(e.target.checked);
                }}
              />
            </div>
          </div>
        }
        loading={<Loading status={loading}></Loading>}
      />
      <div className="w-full px-4 pb-8 overflow-x-auto">{Table}</div>
    </Background>
  );
}
