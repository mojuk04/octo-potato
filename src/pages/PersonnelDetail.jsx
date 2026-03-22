import { useLocation, useNavigate } from "react-router-dom";

const PersonnelDetail = () => {
  const { state: user } = useLocation();
  console.log(user);

  const goHome = useNavigate();

  return (
    <div className="personnel-detail">
      <img src={user?.picture?.large} alt="Personnel Picture" />
      <h3>
        {user?.name?.first} {user?.name?.last} <p>{user?.email}</p>
      </h3>
      <div>
        <button onClick={() => goHome(`/`)}> Go Home </button>
        <button>Go Back</button>
      </div>
    </div>
  );
};

export default PersonnelDetail;
