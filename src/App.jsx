import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchUsers() {
    setLoading(true);

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const data = await response.json();

    // Add fake scores
    const usersWithScores = data.map(user => ({
      ...user,
      score: Math.floor(Math.random() * 100)
    }));

    setUsers(usersWithScores);
    setFilteredUsers(usersWithScores);
    setLoading(false);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  

  function showHighScores() {
    const filtered = users.filter(user => user.score > 50);
    setFilteredUsers(filtered);
  }

  function showLowScores() {
    const filtered = users.filter(user => user.score <= 50);
    setFilteredUsers(filtered);
  }

  function searcghUsers(query) {
    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredUsers(filtered);
  }


  return (
    <div style={{ padding: "20px" }}>
      <h1>User Dashboard</h1>

      <button onClick={showHighScores} style={{ padding: "10px", margin: "5px" }}>
        Show High Scores
      </button>

      <button onClick={showLowScores} style={{ padding: "10px", margin: "5px" }}>
        Show Low Scores
      </button>

      <input
        type="text"
        placeholder="Search users..."
        onChange={e => searcghUsers(e.target.value)}
        style={{ padding: "10px", margin: "5px", width: "200px" }}
      />

      {loading? <p>Loading...</p> : filteredUsers.map(user => (
        <div
          key={user.id}
          style={{
            border: "1px solid gray",
            margin: "10px",
            padding: "10px"
          }}
        >
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Score: {user.score}</p>
        </div>
      ))}
    </div>
  );
}

export default App;