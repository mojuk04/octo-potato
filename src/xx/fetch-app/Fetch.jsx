import { useState } from "react";
import FetchMain from "./fetchMain";
import useCounter from "../../hooks/useCounter";

const Fetch = () => {
  const [user, setUser] = useState({});

  const getData = async () => {
    try {
      const url = "https://randomuser.me/api";
      const response = await fetch(url);
      const data = await response.json();
      setUser(data.results[0]);
    } catch (error) {
      console.log(error);
    }
  };

  // useEffect(() => {
  //   getData();
  // }, []);

  getData();

  const { count, increment, decrement } = useCounter();
  return (
    <div>
      <FetchMain user={user} getData={getData} />

      <button onClick={increment}>+</button>
      <div>{count}</div>
      <button onClick={decrement}>-</button>
    </div>
  );
};

export default Fetch;
