import axios from "axios";

const BASE_URL = "http://localhost:3000";

export async function fetchProjects() {
  const response = await axios.get(`${BASE_URL}/projects`);
  return response.data;
}

export async function fetchProject(id) {
  const response = await axios.get(`${BASE_URL}/projects/${id}`);
  return response.data;
}

export async function createProject(project) {
    const response = await axios.post(
        `${BASE_URL}/projects`,
        project
    )
    return response.data;
}