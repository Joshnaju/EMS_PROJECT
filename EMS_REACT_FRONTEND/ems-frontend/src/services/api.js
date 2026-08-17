import axios from "axios";

//create an axios instance and make the request
// the common connection url will be the base url
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

export default api;
