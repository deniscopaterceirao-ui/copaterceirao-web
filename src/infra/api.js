import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_HOST,
  withCredentials: false,
});

api.interceptors.request.use(function (config) {
  const auth = sessionStorage.getItem("auth");
  if (auth && !config.headers.authorization) {
    config.headers.authorization = auth;
  }
  return config;
});
// Disparado quando a API responde 403; o ForbiddenListener mostra "Sem acesso" e volta.
export const FORBIDDEN_EVENT = "copaterceirao:forbidden";

api.interceptors.response.use(
  (resp) => resp,
  function ({ response }) {
    console.log(response)
    if (!response) {
      throw new Error("0: sem resposta da API");
    }
    if (response.status === 403) {
      window.dispatchEvent(new Event(FORBIDDEN_EVENT));
    }
    if (response.status == "401") {
      sessionStorage.setItem("auth", "");
      // window.location.href = "/";
    }
    throw new Error(`${response.status}: ${response.data.message}`);
  }
);

export default api;
