import { useEffect } from "react";
import { useQuery } from "react-query";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useSnackbar } from "notistack";
import api, { FORBIDDEN_EVENT } from "../infra/api";
import { Background } from "./background";
import { BackgroundContent } from "./backgroundContent";
import { Loading } from "./loading";

const NO_ACCESS_MESSAGE = "Sem acesso!! Você não tem permissão para acessar essa página";

// Volta para a página anterior; se não houver (link aberto direto), vai para a
// página inicial do usuário (/admin, /coach ou /player).
function useGoBack() {
  const navigate = useNavigate();
  return (role) => {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate(role ? `/${role}` : "/", { replace: true });
    }
  };
}

function useProfile() {
  const [searchParams] = useSearchParams();
  // tempAuth: link de acesso gerado pelo admin para abrir a página do jogador.
  const tempAuth = searchParams.get("tempAuth");
  const token = tempAuth ? `bearer ${tempAuth}` : sessionStorage.getItem("auth");

  const query = useQuery(
    ["profile", token],
    async () => {
      const { data } = await api.post("/auth/profile", {}, { headers: { authorization: token } });
      return data;
    },
    { enabled: !!token, retry: false, staleTime: 60 * 1000 }
  );
  return { token, ...query };
}

/**
 * Só mostra a página para os `roles` informados.
 * Sem login: vai para o login e volta para cá depois de entrar.
 * Logado sem permissão: mostra "Sem acesso" e volta para a página anterior.
 */
export function RequireRole({ roles, children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { enqueueSnackbar } = useSnackbar();
  const goBack = useGoBack();
  const { token, data: profile, isError } = useProfile();

  const allowed = !!profile && roles.includes(profile.role);

  useEffect(() => {
    if (!token || isError) {
      const current = location.pathname + location.search;
      navigate(`/?redirect=${encodeURIComponent(current)}`, { replace: true });
      return;
    }
    if (profile && !allowed) {
      enqueueSnackbar(NO_ACCESS_MESSAGE, { variant: "error", preventDuplicate: true });
      goBack(profile.role);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isError, profile, allowed]);

  if (!allowed) {
    return (
      <Background>
        <BackgroundContent>
          <Loading status />
        </BackgroundContent>
      </Background>
    );
  }
  return children;
}

/**
 * Quando a API responde 403 (sem permissão) em qualquer tela,
 * mostra "Sem acesso" e volta para a página anterior.
 */
export function ForbiddenListener() {
  const { enqueueSnackbar } = useSnackbar();
  const goBack = useGoBack();

  useEffect(() => {
    let handling = false;
    const onForbidden = () => {
      // várias chamadas podem falhar juntas: volta uma vez só
      if (handling) return;
      handling = true;
      enqueueSnackbar(NO_ACCESS_MESSAGE, { variant: "error", preventDuplicate: true });
      goBack();
      setTimeout(() => (handling = false), 1000);
    };
    window.addEventListener(FORBIDDEN_EVENT, onForbidden);
    return () => window.removeEventListener(FORBIDDEN_EVENT, onForbidden);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
