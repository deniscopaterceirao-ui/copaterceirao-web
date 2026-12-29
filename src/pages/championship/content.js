export const teamLabel = ({ id, name, category }) =>
  `${name || `Time #${id}`}${category ? ` (${category.name})` : ""}`;

export const page = {
  updateChampionshipConfirm: "Atualizar Campeonato",
  nameChampionship: "Nome do campeonato",
  titleCategory: "Categoria",
  keysChampionshp: "Numero de chaves",
  gamePerKeysChampionshp: "Numero de jogos por chave",
  teamsTitle: "Times",
  teamsHint: "Marque os times que vão jogar este campeonato",
  teamsLocked: "Para mudar os times, limpe o campeonato",
  teamsEmpty: "Nenhum time cadastrado",
  teamsMinimum: "Marque pelo menos 2 times para iniciar",
  startChampionshipDialog: "Deseja mesmo iniciar o campeonato??",
  startChampionshipDialogContent: "Após fazer isso não terá como editá-lo",
  confirmStart: "Iniciar",
  cancelStart: "Cancelar"
};
