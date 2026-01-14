import GameButtons from "./GameButtons";
import useFetch from "./useFetch";

const Home = () => {
  const { error, isPending, data: codes } = useFetch('http://localhost:8000/codes')

  return (
    <div className="home">
      { error && <div>{ error }</div> }
      { isPending && <div>Loading...</div> }
      { codes && <GameButtons /> }
    </div>
  );
}
 
export default Home;
