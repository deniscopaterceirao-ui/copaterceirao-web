import { teamLabel } from "../../content";
import { Games } from "../Games";

const keyTeamNames = ({ sumulas = [] }) =>
  [
    ...new Map(
      sumulas
        .flatMap((sumula) => sumula.teams)
        .map((team) => [team.id, teamLabel(team)])
    ).values(),
  ]
    .sort((nameA, nameB) => nameA.localeCompare(nameB))
    .join(", ");

export function Keys({ championshipKeys, teams, onTeamsChange }) {
  return (
    <div>
      {championshipKeys?.map((key) => (
        <div className="mr-4 mb-4 p-4 w-full border-2 rounded-md border-green-500">
          <p className="mb-5">
            <span className="mr-2 font-bold text-green-700">
              Chave: {key.name}
            </span>
            <span className="text-zinc-600">{keyTeamNames(key)}</span>
          </p>
          {!key.sumulas
            ? "Sem jogos..."
            : key.sumulas.map((sumula) => (
                <Games
                  key={sumula.id}
                  game={sumula}
                  teams={teams}
                  onTeamsChange={onTeamsChange}
                />
              ))}
        </div>
      ))}
    </div>
  );
}
