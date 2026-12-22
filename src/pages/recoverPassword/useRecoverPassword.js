import { useState } from "react";
import api from "../../infra/api";
import { useSnackbar } from "notistack";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function useRecoverPassword() {
  const [form, setForm] = useState({ email: "" });
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const recover = async () => {
    const { email } = form;
    try {
      const { data } = await api.post("/auth/recover-password", {
        email,
        origin: window.location.origin,
      });
      enqueueSnackbar("É Gooll!! foi enviado um email ", {
        variant: "success",
      });
    } catch (error) {
      const errorMessage = {
        EMAILDONTFIND: "Falta!! não foi possível achar esse email",
      };
      enqueueSnackbar(
        errorMessage[error.message.split(": ")[1]] ||
        "Na trave, ocorreu um erro, tente novamente mais tarde",
        {
          variant: "error",
        }
      );
    }
  };

  const changePassword = async ({ firstPassword, secondPassword }) => {
    if (firstPassword != secondPassword) {
      enqueueSnackbar("Na trave!! as senhas estão diferentes", {
        variant: "error",
      });
      return;
    }
    let config;
    if (searchParams.get("tempAuth")) {
      config = {
        headers: {
          authorization: `bearer ${searchParams.get("tempAuth")}`,
        },
      };
    }
    await api.put(
      `/user/${searchParams.get("id")}`,
      { password: secondPassword },
      config
    );
    enqueueSnackbar("Goll!! sua senha foi mudada com sucesso", {
      variant: "success",
    });
    navigate("/")
  }

  return {
    recover,
    form,
    setForm,
    changePassword
  };
}
