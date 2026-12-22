import { Games } from "../Games";

export function Keys({ championshipKeys, teams }) {
  return (
    <div>
      {championshipKeys?.map((key) => (
        <div className="mr-4 mb-4 p-4 w-full border-2 rounded-md border-green-500">
          <p className="text-green-700 font-bold mb-5">Chave: {key.name}</p>
          {!key.sumulas
            ? "Sem jogos..."
            : key.sumulas.map((sumula) => (
                <Games game={sumula} teams={teams} />
              ))}
        </div>
      ))}
    </div>
  );
}
