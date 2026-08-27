import api from "./api";

export const getProjects = () => {
  return api.get("projects/");
};

export const getProject = (id) => {
  return api.get(`projects/${id}/`);
};

export const addProjects = (project) => {
  return api.post("projects/", project);
};

export const updateProjects = (id, project) => {
  return api.put(`projects/${id}/`, project);
};

export const deleteProjects = (id) => {
  return api.delete(`projects/${id}/`);
};
