import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import UserCart from "./components/UserCard";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((error) => console.log(error));
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="div1">
      <header className="header">
       <h1>🌟 Welcome to the User Directory</h1>
       <p>Search and explore user profiles interactively</p>
     </header>
      <h2>User List</h2>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="searchInput"
      />

      <div className="main">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserCart
              key={user.id}
              name={user.name}
              email={user.email}
              avatar={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
            />
          ))
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </div>
  );
}

export default App;