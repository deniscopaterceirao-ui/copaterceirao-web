import React, { useState } from "react";
import useSign from "./useSign";
import Pic from "../../components/pic";
import { Loading } from "../../components/loading";
import { useMutation } from "react-query";
import { Background } from "../../components/background";
import { BackgroundContent } from "../../components/backgroundContent";

const Sign = () => {
  const { sign, form, getFormValue } = useSign();
  const { isLoading, isSuccess, mutate } = useMutation(sign);

  return (
    <Background width="fit-content" height="auto">
      <BackgroundContent>
        <div className="mx-4 w-[300px]">
          <div class="flex justify-center">
            <h3 className="text-2xl mr-3 mb-10 font-bold text-center">
              Cadastro
            </h3>
            {isLoading && <Loading status={true} />}
          </div>
          <div className="flex flex-col items-center justify-center">
            <label className="text-sm" for="categoryUser">Como você utilizará a Copa Terceirão? </label>
            <select
              ref={form.role}
              className="p-3 block text-sm w-full border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
              id="categoryUser"
            >
              <option value="player">Jogador</option>
              <option value="coach">Treinador</option>
            </select>
            <label className="text-sm" for="nameUser">Qual seu nome completo? </label>
            <input
              id="nameUser"
              type="text"
              placeholder="Nome"
              ref={form.name}
              className="mb-5 p-3 block text-sm w-full border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <label className="text-sm" for="emailUser">Qual seu email? </label>
            <input
              id="emailUser"
              type="text"
              placeholder="Email"
              ref={form.email}
              className="mb-5 p-3 block text-sm w-full border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <label className="text-sm" for="loginUser">Qual seu login? </label>
            <input
              id="loginUser"
              type="text"
              placeholder="Login"
              ref={form.login}
              className="mb-5 p-3 block text-sm w-full border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <label className="text-sm" for="RGUser">Qual o numero do seu RG? </label>
            <input
              id="RGUser"
              type="text"
              placeholder="RG"
              ref={form.rg}
              maxLength="13"
              onChange={(e) => {
                e.target.value = e.target.value.replace(/\D/g, "");
                e.target.value = e.target.value.replace(/(\d{2})(\d{3})(\d{3})(\d{1})$/, "$1.$2.$3-$4")
              }}
              className="mb-5 p-3 block text-sm w-full border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <label className="text-sm" for="niverUser">Qual seu aniversário? </label>
            <input
              id="niverUser"
              placeholder="Data de aniversário"
              maxLength="10"
              className="p-3 mb-5 block text-sm w-full border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
              ref={form.birthday}
              onChange={(e) => {
                let input = e.target;
                if (e.charCode < 47 || e.charCode > 57) {
                  e.preventDefault();
                }
                var len = input.value.length;

                if (len !== 1 || len !== 3) {
                  if (e.charCode == 47) {
                    e.preventDefault();
                  }
                }

                if (len === 2) {
                  input.value += "/";
                }

                if (len === 5) {
                  input.value += "/";
                }
              }}
            />
            <label className="text-sm" for="passUser">Qual a sua senha? </label>
            <input
              id="passUser"
              type="password"
              placeholder="Senha"
              ref={form.password}
              className="mb-5 p-3 block text-sm w-full border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <label className="text-sm" for="passUser2">Poderia repetir senha acima? </label>
            <input
              id="passUser2"
              type="password"
              placeholder="Repita sua senha"
              ref={form.secondPassword}
              className="mb-5 p-3 block text-sm w-full border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <div className="flex items-center justify-center w-full">
              <div className="w-1/2">
                <Pic
                  round="rounded-full"
                  reference={form.profilePic}
                  type="de perfil"
                />
              </div>
              <div className="w-1/2">
                <Pic round="" reference={form.documentPic} type="do documento" />
              </div>
            </div>
            <div className="flex items-baseline justify-center">
              <button
                onClick={() => mutate(getFormValue(form))}
                className="px-6 py-2 mt-4 text-white bg-green-500 hover:bg-green-600 active:bg-green-700 rounded-lg"
              >
                Se cadastrar
              </button>
            </div>
          </div>
        </div>
      </BackgroundContent>
    </Background>
  );
};

export default Sign;
