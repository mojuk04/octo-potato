import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Personnel = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const fetchData = () => {
    const url = "https://randomuser.me/api/?results=7";
    fetch(url)
      .then((res) => res.json())
      .then((data) => setUsers(data.results))
      .catch((err) => console.log(err));
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <section className="personnel-section">
      {users.map((user) => {
        const { name, email, picture } = user;
        return (
          <div key={email} className="personnel">
            <img src={picture?.large} alt="" />
            <h3>
              {name?.first} {name?.last}
            </h3>
            <p>{email}</p>
            <button
              onClick={() => navigate(`/personnel/${email}`, { state: user })}
            >
              Personnel Detail
            </button>
          </div>
        );
      })}
    </section>
  );
};

export default Personnel;
