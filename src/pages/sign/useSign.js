import { useRef, useState } from "react";
import api from "../../infra/api";
import { useSnackbar } from "notistack";
import { useNavigate } from "react-router-dom";
import uuid from "react-uuid";
import { isEmpty } from "@firebase/util";
import { uploadmage } from "../../utils";

export default function useSign() {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const form = {
    name: useRef(null),
    email: useRef(null),
    login: useRef(null),
    password: useRef(null),
    rg: useRef(null),
    birthday: useRef(null),
    secondPassword: useRef(null),
    documentPic: useRef(null),
    profilePic: useRef(null),
    role: useRef(null),
  };
  const getFormValue = (form) => ({
    name: form.name.current.value,
    email: form.email.current.value,
    birthday: form.birthday.current.value,
    login: form.login.current.value,
    rg: form.rg.current.value,
    password: form.password.current.value,
    secondPassword: form.secondPassword.current.value,
    role: form.role.current.value,
    documentPic: form.documentPic.current.files.length > 0 && [form.documentPic.current.files[0]],
    profilePic: form.profilePic.current.files.length > 0 && [form.profilePic.current.files[0]],
  })

  const sign = async (data) => {
    console.log(data)
    try {
      const requiredFields = [
        { value: data.role, label: "Como você utilizará a Copa Terceirão" },
        { value: data.name, label: "Nome completo" },
        { value: data.email, label: "Email" },
        { value: data.login, label: "Login" },
        { value: data.rg, label: "RG" },
        { value: data.birthday, label: "Aniversário" },
        { value: data.password, label: "Senha" },
        { value: data.secondPassword, label: "Repita sua senha" },
      ];

      const missingField = requiredFields.find((field) => isEmpty(field.value));
      if (missingField) {
        enqueueSnackbar(`Falta!! preencha o campo: ${missingField.label}`, {
          variant: "warning",
        });
        return;
      }

      if (data.password != data.secondPassword) {
        enqueueSnackbar("Falta!! senhas não são iguais", {
          variant: "warning",
        });
        return;
      }

      // A tela usa DD/MM/AAAA; a API/Postgres espera AAAA-MM-DD.
      const [day, month, year] = data.birthday.split("/").map(Number);
      const date = new Date(Date.UTC(year, month - 1, day));
      if (
        !year || year < 1900 ||
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
      ) {
        enqueueSnackbar("Falta!! data de aniversário inválida, use DD/MM/AAAA", {
          variant: "warning",
        });
        return;
      }
      const birthday = date.toISOString().slice(0, 10);

      let profilePic = "",
        documentPic = "";

      if (data.profilePic && data.profilePic.length > 0) {
        profilePic = await uploadmage(
          data.profilePic[0],
          `user/profile/${uuid()}.${data.profilePic[0].type.split("/")[1]}`
        );
      }

      if (data.documentPic && data.documentPic.length > 0) {
        documentPic = await uploadmage(
          data.documentPic[0],
          `user/document/${uuid()}.${data.documentPic[0].type.split("/")[1]}`
        );
      }

      await api.post("/auth/sign", { ...data, birthday, profilePic, documentPic });
      enqueueSnackbar("Você foi cadastrado com sucesso", {variant: 'success'});
      setTimeout(() => {
        navigate("/")
      }, 1000)
    } catch (error) {
      console.log(error);
      const duplicated = error.message.match(/^400:.*?\{\{(\w+)\}\}/);
      let message = "Na trave, ocorreu um erro ao realizar o cadastro";
      if (duplicated) {
        message = `Na trave!! ${duplicated[1]} já existente`;
      } else if (error.message.includes("INVALIDBIRTHDAY")) {
        message = "Falta!! data de aniversário inválida, use DD/MM/AAAA";
      }
      enqueueSnackbar(message, { variant: "error" });
    }
  };

  return {
    form,
    sign,
    getFormValue
  };
}
