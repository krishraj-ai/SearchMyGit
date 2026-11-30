import "./App.css"
import { useState } from "react";
const App = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  async function searchUser(e) {
    e.preventDefault();
    // console.log(username);
    let url = `https://api.github.com/users/${encodeURIComponent(username)}`;
    setLoading(true);
    setError(null);
    try {
      setLoading(true);
      const res = await fetch(url);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      setUser(data);
    } catch (err) {
      setError(err.message);
      //setLoading(false);
    } finally {
      setLoading(false);
    }
  }
    
  return (<>
    <div className="container">
      <h1>GitHub Profile Viewer</h1>
      <form onSubmit={searchUser}>
        <input type="search" placeholder="Enter GitHub username..." value={username} onChange={(e) => setUsername(e.target.value)} />
        <button type="submit">Search</button>
      </form>
      <div className="profile">
        {user && (
          <div className="profile-card">
            <img src={user.avatar_url} alt="" />
            <h2>{user.login}</h2>
            <p>{user.name}</p>
            <a href={user.html_url} target="_blank" rel="noopener noreferrer">View Profile</a>
          </div>
        )}
      </div>
    </div>
  </>)
}
export default App