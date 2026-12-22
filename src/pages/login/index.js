import React from "react";
import { Background } from "../../components/background";
import { BackgroundContent } from "../../components/backgroundContent";
import { content } from "./content";
import useLogin from "./useLogin";

const Login = () => {
  const { loginHandler, form, setForm } = useLogin();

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
            setForm((formActual) => ({ ...formActual, user: e.target.value }));
          }}
          placeholder={content.user.placeholder}
          className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-green-600"
        />
        <div className="mt-4">
          <label className="block">{content.password.text}</label>
          <input
            type="password"
            onChange={(e) => {
              setForm((formActual) => ({
                ...formActual,
                password: e.target.value,
              }));
            }}
            placeholder={content.user.placeholder}
            className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-green-600"
          />
        </div>
        <div className="mt-4 text-center">
          <a href="/recover-password">
            <u>Esqueci minha senha</u>
          </a>
        </div>
        <div className="mt-4 text-center">
          <a href="/sign">
            <u>Cadastrar-se</u>
          </a>
        </div>
        <div className="flex items-baseline justify-center">
          <button
            onClick={() => loginHandler()}
            className="px-6 py-2 mt-4 text-white bg-green-500 hover:bg-green-600 active:bg-green-700 rounded-lg"
          >
            Login
          </button>
        </div>
      </div>
      </BackgroundContent>
    </Background>
  );
};

export default Login;
