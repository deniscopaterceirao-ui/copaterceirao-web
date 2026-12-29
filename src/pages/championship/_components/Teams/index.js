import { Loading } from "../../../../components/loading";
import { page, teamLabel } from "../../content";

export function Teams({
  teams,
  categoryId,
  enrolledCount,
  locked,
  loading,
  saving,
  onToggle,
}) {
  return (
    <section className="mt-6 border-t pt-4">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-bold">{page.teamsTitle}</h4>
        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
          {enrolledCount} {enrolledCount === 1 ? "inscrito" : "inscritos"}
        </span>
      </div>
      <p className="mb-2 text-sm text-zinc-600">
        {locked ? page.teamsLocked : page.teamsHint}
      </p>
      <Loading status={loading} />
      {!loading && teams.length === 0 && (
        <p className="py-4 text-center text-zinc-600">{page.teamsEmpty}</p>
      )}
      <ul className="divide-y">
        {teams.map((team) => (
          <li key={team.id}>
            <label
              className={`flex min-h-[56px] items-center gap-3 py-2 ${
                locked ? "" : "cursor-pointer"
              }`}
            >
              {!locked && (
                <input
                  type="checkbox"
                  className="h-6 w-6 shrink-0 accent-green-600"
                  checked={team.enrolled}
                  disabled={saving}
                  onChange={() => onToggle(team)}
                />
              )}
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">
                  {teamLabel(team)}
                </span>
                <span className="block text-sm text-zinc-600">
                  {team.city}
                </span>
              </span>
              {team.categoryId && team.categoryId !== categoryId && (
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
                  Outra categoria
                </span>
              )}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
