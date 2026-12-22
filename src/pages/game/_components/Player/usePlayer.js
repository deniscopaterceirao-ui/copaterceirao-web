import { useNavigate } from "react-router-dom";
import api from "../../../../infra/api";

export function usePlayer() {
  const navigate = useNavigate();

  const loginWithId = async (userId) => {
    const { data: playerLink } = await api.get(`/user/${userId}/login/link`);
    navigate(`/player?tempAuth=${encodeURI(playerLink.access_token)}`);
  };

  return {
    loginWithId,
  };
}
