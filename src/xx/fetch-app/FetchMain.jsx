import React from "react";

const FetchMain = ({ user }) => {
  console.log(user);
  return (
    <main id="fetch-main">
      {/* <h4>
        {user?.firstname} {user?.lastname}
      </h4>
      <p>{user?.email}</p>
      <img src={user?.picture?.large} alt="user-img" /> */}
    </main>
  );
};

export default FetchMain;
