import { useSnackbar } from "notistack";
import api from "../infra/api";
import uuid from "react-uuid";
import { getImage, uploadmage } from "../utils";
import { useSearchParams } from "react-router-dom";

export const useUserService = () => {
  const { enqueueSnackbar } = useSnackbar();
  const [searchParams] = useSearchParams();

  const getUser = async () => {
    try {
      let config;
      if (searchParams.get("tempAuth")) {
        config = {
          headers: { authorization: `bearer ${searchParams.get("tempAuth")}` },
        };
      }

      const { data: userAuth } = await api.post("/auth/profile", {}, config);
      const { data } = await api.get(`/user/${userAuth.id}`, config);
      data.profilePic = data.profilePic && (await getImage(data.profilePic));
      data.documentPic = data.documentPic && (await getImage(data.documentPic));
      return data || {};
    } catch (e) {
      console.log(e);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao buscar as informações do usuário", {
        variant: "error",
      });
    }
  };

  const updateUser = async (data) => {
    try {
      let profilePic,
        documentPic;

      if (data.profilePic?.length > 0) {
        profilePic = await uploadmage(
          data.profilePic[0],
          data.profilePic[0].customName
            ? data.profilePic[0].customName
            : `user/profile/${uuid()}.${data.profilePic[0].type.split("/")[1]}`
        );
      }

      if (data.documentPic?.length > 0) {
        documentPic = await uploadmage(
          data.documentPic[0],
          data.documentPic[0].customName
            ? data.documentPic[0].customName
            : `user/document/${uuid()}.${data.documentPic[0].type.split("/")[1]}`
        );
      }

      data.birthday = data.birthday && data.birthday.split("/").reverse().join("-");
      let config;
      if (searchParams.get("tempAuth")) {
        config = {
          headers: {
            authorization: `bearer ${searchParams.get("tempAuth")}`,
          },
        };
      }
      data = { ...data, profilePic, documentPic };
      if (Object.values(data).every((el) => el === undefined)) {
        return;
      }
      await api.put(`/user/${searchParams.get("id")}`, data, config);
      enqueueSnackbar("Goll!! usuário editado com sucesso", {
        variant: "success",
      });
      return;
    } catch (error) {
      console.log(error);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao editar o usuário", {
        variant: "error",
      });
    }
  };

  const clearImageOfUser = async (typeImage) => {
    try {
      let config;
      if (searchParams.get("tempAuth")) {
        config = {
          headers: {
            authorization: `bearer ${searchParams.get("tempAuth")}`,
          },
        };
      }
      await api.put(`/user/${searchParams.get("id")}`, { [typeImage]: null }, config);
    } catch (error) {
      console.log(error);
      enqueueSnackbar("Na trave!! Ocorreu um erro ao editar o usuário", {
        variant: "error",
      });
    }
  };

  return {
    getUser,
    updateUser,
    clearImageOfUser,
  };
};
