export function PlayerAction({ player, onAdd }) {
  return (
    <div className="flex justify-center font-normal">
      <div
        onClick={() => onAdd("points", player)}
        className="items-center flex flex-col hover:bg-green-700 active:bg-green-800 p-2 rounded-md"
      >
        <div className="flex flex-col text-black w-6 h-6 items-center direction-column rounded-xl bg-white">
          {player.points}
        </div>
        {onAdd && "+1 "} Pontos
      </div>
      <div
        onClick={() => onAdd("faults", player)}
        className="items-center flex flex-col hover:bg-green-700 active:bg-green-800 p-2 rounded-md"
      >
        <div className="flex flex-col text-black w-6 h-6 items-center direction-column rounded-xl bg-white">
          {player.faults}
        </div>
        {onAdd && "+1 "}Faltas
      </div>
      <div
        onClick={() => onAdd("infractions", player)}
        className="items-center flex flex-col hover:bg-green-700 active:bg-green-800 p-2 rounded-md"
      >
        <div className="flex flex-col text-black w-6 h-6 items-center direction-column rounded-xl bg-white">
          {player.infractions}
        </div>
        {onAdd && "+1 "} Infrações
      </div>
    </div>
  );
}
