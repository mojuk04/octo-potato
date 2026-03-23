import React from "react";
import { useNavigate, Outlet } from "react-router-dom";

const Paths = () => {
  const navigate = useNavigate();
  return (
    <section className="paths-section">
      <h3>Paths Header</h3>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas porro
      quibusdam optio ab laudantium veritatis rerum voluptatem, libero eaque,
      doloribus sint. Aliquid asperiores debitis neque possimus, odit soluta
      iste aliquam nobis maiores, unde odio culpa facere rem, veritatis
      exercitationem quis? Lorem ipsum dolor sit amet, consectetur adipisicing
      elit. Cumque, recusandae nihil. Asperiores assumenda molestias earum
      nesciunt aperiam nisi corporis provident vel, dignissimos voluptas eaque
      natus vero dolor sunt quasi dicta officiis mollitia qui doloribus soluta
      quidem distinctio reprehenderit? Inventore, consectetur. Lorem ipsum
      dolor, sit amet consectetur adipisicing elit. Ipsa hic nemo tempora iure
      quis impedit. Ducimus nobis ex molestiae id mollitia doloribus sequi quo,
      suscipit deserunt saepe neque explicabo? Adipisci, sunt corporis? Et iste
      tempore ea, rerum autem necessitatibus voluptates.
      <div>
        <button onClick={() => navigate("frontend")}>Frontend</button>
        <button onClick={() => navigate("backend")}>Backend</button>
      </div>
      <Outlet />
    </section>
  );
};

export default Paths;
