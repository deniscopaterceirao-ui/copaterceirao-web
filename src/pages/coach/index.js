import { useEffect, useState } from "react";
import { useQuery } from "react-query";
import { useNavigate } from "react-router-dom";
import { Background } from "../../components/background";
import { BackgroundContent } from "../../components/backgroundContent";
import { Loading } from "../../components/loading";
import { useUserService } from "../../services/useUserService";
import { useChampionshipService } from "../../services/useChampionshipService";
import { useCategoryGameService } from "../../services/useCategoryGameService";

export default function Coach() {
  const { getUser } = useUserService();
  const { fetchChampionship } = useChampionshipService();
  const { fetchCategoryGame } = useCategoryGameService();
  const navigate = useNavigate();
  const [categoryFilter, setCategoryFilter] = useState("");
  const { isLoading, data: user } = useQuery("coach", getUser)
  const { isLoading: isLoadingChampionships, data: championships } = useQuery(
    "coachChampionships",
    fetchChampionship
  );
  const { data: categories } = useQuery("categoryGame", fetchCategoryGame);

  const initials = user?.name
    ? user.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("")
    : "";

  useEffect(() => {
    if (user?.role && user?.role !== "coach") navigate("/");
  }, [user, navigate]);

  if (isLoading) return <Background>
    <BackgroundContent>
      <Loading status={isLoading} />
    </BackgroundContent>
  </Background>

  const filteredChampionships = Array.isArray(championships)
    ? championships.filter(
      (c) => !categoryFilter || String(c.categoryId) === String(categoryFilter)
    )
    : []

  return (
    <Background>
      <div className="flex flex-col">
        <BackgroundContent>
          <div className="w-[300px]">
            <div className="flex justify-center gap-[12px]">
              <h3 className="text-center">
                {user?.name}
              </h3>
              <a
                className="self-end mr-5 w-fit"
                href={`/coach/edit/?id=${user?.id?.toString()}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                </svg>
              </a>
            </div>
            {isLoading && <Loading status={true} />}
            <div
              className={`flex m-auto p-2 border-2 my-4 rounded-full w-64 h-64 flex-col items-center justify-center`}
            >
              {user?.profilePic?.url ? (
                <img
                  src={user.profilePic.url}
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "100%",
                    backgroundColor: "#d1d5db",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#374151",
                    fontSize: "2rem",
                    fontWeight: "700",
                  }}
                >
                  {initials || "?"}
                </div>
              )}
            </div>
          </div>
        </BackgroundContent>

        <div className="mt-10">
          <BackgroundContent>
            <div className="w-[300px] flex flex-col">
              <div className="flex justify-between items-center">
                <h3 className="font-bold">Gerencie seus times e campeonatos</h3>
                <Loading status={isLoadingChampionships} />
              </div>
              <label className="text-sm mt-3" htmlFor="categoryFilter">
                Filtrar por categoria
              </label>
              <select
                id="categoryFilter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="p-3 text-sm w-full border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
              >
                <option value="">Todas</option>
                {Array.isArray(categories) &&
                  categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
              </select>
              <div className="flex flex-col mt-2">
                {filteredChampionships.length > 0 ? (
                  filteredChampionships.map((championship) => (
                    <a
                      key={championship.id}
                      href={`/coach/championship?id=${championship.id}`}
                      className="flex justify-between items-center p-3 my-1 font-bold rounded-md text-white bg-green-500 hover:bg-green-600 active:bg-green-700"
                    >
                      <span>{championship.name}</span>
                      <span className="text-xs font-normal">
                        {championship.category?.name}
                      </span>
                    </a>
                  ))
                ) : (
                  <p className="text-center text-sm text-gray-600 my-2">
                    Nenhum campeonato encontrado
                  </p>
                )}
              </div>
            </div>
          </BackgroundContent>
        </div>

      </div >
    </Background >
  );
}
