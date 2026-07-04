import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";

function fetchProject(id) {
  return axios.get(`http://localhost:3000/projects/${id}`)
    .then(res => res.data);
}

function Projectdetails() {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["project", id],
    queryFn: () => fetchProject(id),
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error loading project</p>;

  return (
    <div>
      <h1>{data.name}</h1>
      <p>{data.description}</p>
    </div>
  );
}

export default Projectdetails;