import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const PersonnelDetail = () => {
  // const { state: personnel } = useLocation();
  const navigate = useNavigate();

  const { email } = useParams();

  const [personnel, setPersonnel] = useState("");

  useEffect(() => {
    fetch(`https://randomuser.me/api/?results=7${email}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Something went wrong");
        }
        return res.json();
      })
      .then((data) => setPersonnel(data.results[0]))
      .catch((err) => console.log(err));
  }, [email]);

  return (
    <div className="personnel-detail">
      <img src={personnel?.picture?.large} alt="" />
      <h2>
        {personnel?.name?.first} {personnel?.name?.last}{" "}
      </h2>
      <p>{personnel?.email}</p>
      <div>
        <button onClick={() => navigate("/")}>Go Home</button>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    </div>
  );
};

export default PersonnelDetail;
