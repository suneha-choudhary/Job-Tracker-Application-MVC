import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

export const fetchCompanies = () => API.get("/companies");
export const addCompany = (data) => API.post("/companies", data);

export const fetchApplications = () =>API.get("/applications");
export const addApplication = (data) => API.post("/applications", data);
export const updateStatus = (id, status) => API.put(`/applications/${id}`, {status});
export const deleteApplication = (id) => API.delete(`/applications/${id}`);