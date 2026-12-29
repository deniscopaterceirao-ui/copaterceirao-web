import { Loading } from "../../../../components/loading";
import { page, teamLabel } from "../../content";

export function Teams({
  teams,
  enrolledCount,
  locked,
  loading,
  saving,
  onToggle,
}) {
  return (
    <details className="group mt-6 border-t pt-4">
      <summary className="flex min-h-[48px] cursor-pointer list-none items-center gap-3 rounded-lg border px-4 py-2 hover:bg-zinc-50 focus:outline-none focus-visible:ring-1 focus-visible:ring-green-600 [&::-webkit-details-marker]:hidden">
        <h4 className="flex-1 text-lg font-bold">{page.teamsTitle}</h4>
        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
          {enrolledCount} {enrolledCount === 1 ? "inscrito" : "inscritos"}
        </span>
        <svg
          className="h-5 w-5 text-green-600 transition-transform group-open:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </summary>
      <p className="mb-2 mt-3 text-sm text-zinc-600">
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
            </label>
          </li>
        ))}
      </ul>
    </details>
  );
}
