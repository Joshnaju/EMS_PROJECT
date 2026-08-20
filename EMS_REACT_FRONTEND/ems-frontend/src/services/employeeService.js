import api from "./api";

export const getEmployees = () => {
  return api.get("employees/");
};

export const addEmployee = (employee) => {
  return api.post("employees/", employee);
};

export const updateEmployee = (id, employee) => {
  return api.put(`employees/${id}/`, employee);
};

export const deleteEmployee = (id) => {
  return api.delete(`employees/${id}/`);
};
