import { useCollection } from "../hooks/useCollection";

function Home() {
  const { data } = useCollection("users");
  console.log(data);
  return <div>Home</div>;
}

export default Home;
