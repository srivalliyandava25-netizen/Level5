import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function fetchProjects() {
  return axios.get("http://localhost:3000/projects")
    .then(res => res.data);
}

function Projects() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
    staleTime: 5000,
    gcTime: 30000,
    refetchOnWindowFocus: true,
    refetchInterval: 50000
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error loading projects</p>;

  return (
    <div>
      <h1>Projects</h1>

      {data.map((p) => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Projects;