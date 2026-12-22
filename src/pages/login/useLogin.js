import { useState } from "react";
import api from "../../infra/api";
import { useSnackbar } from "notistack";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function useLogin() {
  const [form, setForm] = useState({ user: "", password: "" });
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const loginHandler = async () => {
    const { user, password } = form;
    try {
      const { data } = await api.post("/auth/login", {
        login: user,
        password,
      });
      if (data.access_token) {
        sessionStorage.setItem("auth", `bearer ${data.access_token}`);
      }
      enqueueSnackbar("É Golll!!", { variant: "success" });
      const redirect = searchParams.get("redirect");
      if (redirect) {
        try {
          const url = new URL(redirect);
          navigate(url.pathname + url.search);
        } catch {
          navigate(redirect);
        }
      } else {
        navigate(`/${data.route}`);
      }
    } catch (error) {
      console.error(error);
      const message =
        error.message.split(":")[0] == "400" ?
          "Login ou senha não encontrados" :
          "Ops!!, ocorreu um erro na hora de logar no app";
      enqueueSnackbar(message, { variant: "error" });
    }
  };

  return {
    loginHandler,
    form,
    setForm,
  };
}
