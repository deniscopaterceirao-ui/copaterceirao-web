import axios from "axios";
import api from "./infra/api";

export async function validateUserHasLogged(navigate) {
  if (!sessionStorage.getItem("auth")) {
    navigate("/")
    return
  }
  const { data: user } = await api.post("/auth/profile");
  if (user.role == "player") {
    navigate("/")
  }
}

export async function uploadmage(file, fileName) {
  try {
    const { data } = await api.post("/file", { fileName, contentType: file.type });
    await axios.put(data.url, file);
    return fileName;
  } catch (error) {
    console.log("error on upload image", error)
  }
};

export async function getImage(uri) {
  console.log("aaaaaaaaaaaaa", uri)
  try {
    const { data } = await api.get(`/file/${encodeURIComponent(uri)}`)
    return data
  } catch (error) {
    console.log("error on download image", error)
  }
}

export async function deleteImage(uri) {
  try {
    const { data } = await api.delete(`/file/${encodeURIComponent(uri)}`)
    return data
  } catch (error) {
    console.log("error on delete image", error)

  }
}