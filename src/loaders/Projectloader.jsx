import { fetchProjects, fetchProject } from '../api/Projectapi'

export async function Projectloader() {
  return await fetchProjects();
}

export async function ProjectdetailsLoader({ params }) {
    return await fetchProject(params.id)
}
