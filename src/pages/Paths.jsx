import React from "react";
import { useNavigate, Outlet } from "react-router-dom";


const Paths = () => {
    const navigate = useNavigate()
  return (
    <section className="paths-section">
      <h3>Paths Header</h3>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas porro
      quibusdam optio ab laudantium veritatis rerum voluptatem, libero eaque,
      doloribus sint. Aliquid asperiores debitis neque possimus, odit soluta
      iste aliquam nobis maiores, unde odio culpa facere rem, veritatis
      exercitationem quis?
      <div>
        <button onClick={() => navigate("frontend")}>Frontend</button>
        <button onClick={() => navigate("backend")}>Backend</button>
      </div>
      <Outlet />
    </section>
  );
};

export default Paths;
