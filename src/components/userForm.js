import { useRef } from "react";
import { useMutation, useQuery } from "react-query";
import { Background } from "./background";
import { BackgroundContent } from "./backgroundContent";
import { Header } from "./header";
import { Loading } from "./loading";
import Pic from "./pic";
import { useUserService } from "../services/useUserService";
import { deleteImage } from "../utils";

export default function UserForm({ role }) {
  const form = {
    name: useRef(),
    rg: useRef(null),
    birthday: useRef(null),
    email: useRef(null),
    documentPic: useRef(null),
    profilePic: useRef(null),
  };

  const getFormValue = (form) => ({
    name: form.name.current.value || undefined,
    email: form.email.current.value || undefined,
    birthday: form.birthday.current.value || undefined,
    rg: form.rg.current.value || undefined,
    documentPic:
      form.documentPic.current.files.length > 0
        ? form.documentPic.current.files
        : undefined,
    profilePic:
      form.profilePic.current.files.length > 0
        ? form.profilePic.current.files
        : undefined,
  });

  const setFormValue = ({ name, email, birthday, rg }) => {
    form.name.current.value = name;
    form.email.current.value = email;
    form.birthday.current.value = birthday.split("-").reverse().join("/");
    form.rg.current.value = rg;
  };

  const { getUser, updateUser, clearImageOfUser } = useUserService();
  const { _, data: user, refetch } = useQuery([role, "user"], getUser, {
    cacheTime: 0,
    refetchOnWindowFocus: false,
    onSuccess: (data) => {
      setFormValue(data);
    },
  });

  const { isLoading, mutate } = useMutation(updateUser, {
    onSuccess: () => refetch(),
  });

  const maskDate = (e) => {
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
  };

  return (
    <Background>
      <BackgroundContent>
        <div className="w-[300px]">
          <Header
            title={
              <>
                <h3 className="text-2xl text-center">Editar seu perfil</h3>
              </>
            }
            back={true}
            loading={<Loading status={isLoading} />}
          ></Header>

          <div className="flex justify-center gap-[24px] items-center m-4 align-center text-center">
            <Pic
              round="rounded-full"
              type="de perfil"
              width="128px"
              height="128px"
              currentPic={user?.profilePic?.url}
              fileName={user?.profilePic?.fileName}
              reference={form.profilePic}
              showClean={false}
              handlerClear={(fileName) => {
                deleteImage(fileName);
                clearImageOfUser("profilePic");
              }}
            />
            <Pic
              round=""
              width="128px"
              height="148px"
              className="m-auto m-0"
              type="do documento"
              currentPic={user?.documentPic?.url}
              fileName={user?.documentPic?.fileName}
              reference={form.documentPic}
              handlerClear={(fileName) => {
                deleteImage(fileName);
                clearImageOfUser("documentPic");
              }}
            />
          </div>
          <div className="items-center m-4 align-center ">
            <label className="text-sm">Nome: </label>
            <input
              type="text"
              placeholder={user?.name}
              ref={form.name}
              className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <label className="text-sm">Email: </label>
            <input
              type="text"
              placeholder={user?.email}
              ref={form.email}
              className="w-full p-3 text-sm border rounded-md my-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <label className="text-sm">login: </label>
            <input
              type="text"
              disabled
              value={user?.login}
              className="w-full p-3 text-sm border rounded-md my-2 mr-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <label className="text-sm">RG: </label>
            <input
              type="text"
              placeholder={user?.rg}
              ref={form.rg}
              maxLength="12"
              onChange={(e) => {
                e.target.value = e.target.value.replace(/\D/g, "");
                e.target.value = e.target.value.replace(/(\d{2})(\d{3})(\d{3})(\d{1})$/, "$1.$2.$3-$4");
              }}
              className="w-full p-3 text-sm border rounded-md my-2 mr-2 focus:outline-none focus:ring-1 focus:ring-green-600"
            />
            <label className="text-sm">Nascimento: </label>
            <input
              maxLength="10"
              ref={form.birthday}
              className="w-full p-3 text-sm border rounded-md my-2 mr-2 focus:outline-none focus:ring-1 focus:ring-green-600"
              placeholder={user?.birthday && user?.birthday.split("-").reverse().join("/")}
              onChange={maskDate}
            />
            <div className="flex items-baseline justify-center">
              <button
                onClick={() => mutate(getFormValue(form))}
                className="px-6 py-2 mt-4 text-white bg-green-500 hover:bg-green-600 active:bg-green-700 rounded-lg"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      </BackgroundContent>
    </Background>
  );
}
