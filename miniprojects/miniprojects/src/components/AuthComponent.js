import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function AuthComponent() {

  const { loggedIn, login, logout } = useContext(AuthContext);

  return (
    <div>
      <h2>User Authentication</h2>

      {loggedIn ? (
        <>
          <p>Welcome User!</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <p>Please Login</p>
          <button onClick={login}>Login</button>
        </>
      )}

    </div>
  );
}

export default AuthComponent;