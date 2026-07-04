import { redirect } from "react-router-dom";
import { createProject } from "../api/Projectapi";

export async function addProjectAction({ request }) {
  const formData = await request.formData();

  const project = {
    name: formData.get("name"),
    description: formData.get("description"),
  };

  await createProject(project);

  return redirect("/projects");
}