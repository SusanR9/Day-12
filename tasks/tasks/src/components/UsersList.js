import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

function UsersList() {

  const users = useContext(UserContext);

  return (

    <div>

      <h2>Users From API</h2>

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

    </div>

  );

}

export default UsersList;