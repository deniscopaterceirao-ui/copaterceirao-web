import React, { useEffect, useState } from "react";
import { Background } from "../../components/background";
import { BackgroundContent } from "../../components/backgroundContent";
import { content } from "./content";
import useRecoverPassword from "./useRecoverPassword";
import { useSearchParams } from "react-router-dom";
import { Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";

const RecoverPassword = () => {
  const { recover, form, setForm, changePassword } = useRecoverPassword();
  useEffect(() => {
    const action = searchParams.get("action");
    if (action === "CP") {
      setChangePassword(true);
    }
  }, []);
  const [searchParams, setSearchParams] = useSearchParams();
  const [openChangePassword, setChangePassword] = useState(false);
  const [firstPassword, setFirstPassword] = useState("");
  const [secondPassword, setSecondPassword] = useState("");
  
  return (
    <Background height="100%">
      <BackgroundContent>
        <div className="mx-4 w-[300px]">
          <h3 className="text-5xl mb-10 font-bold text-center">
            {content.title}
          </h3>
          <label className="block" for="email">
            {content.user.text}
          </label>
          <input
            type="text"
            onChange={(e) => {
              setForm((formActual) => ({ ...formActual, email: e.target.value }));
            }}
            placeholder={content.user.placeholder}
            className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-green-600"
          />
          <div className="flex items-baseline justify-center">
            <button
              onClick={() => recover()}
              className="px-6 py-2 mt-4 text-white bg-green-500 hover:bg-green-600 active:bg-green-700 rounded-lg"
            >
              {content.recover}
            </button>
          </div>
        </div>
        <Dialog open={openChangePassword}>
          <DialogTitle>Qual a sua nova senha?</DialogTitle>
          <DialogContent>
            <input
              type="password"
              placeholder="Nova Senha"
              value={firstPassword}
              onChange={(e) => {
                setFirstPassword(e.target.value);
              }}
              className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <input
              type="password"
              placeholder="Repita a nova Senha"
              value={secondPassword}
              onChange={(e) => {
                setSecondPassword(e.target.value);
              }}
              className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
          </DialogContent>
          <DialogActions className="text-center">
            <button
              className="rounded-xl text-white bg-green-500 hover:bg-green-600 active:bg-green-700 p-3"
              onClick={() => {
                changePassword({ firstPassword, secondPassword });
              }}
            >
              Mudar a senha
            </button>
          </DialogActions>
        </Dialog>
      </BackgroundContent>
    </Background>
  );
};

export default RecoverPassword;
