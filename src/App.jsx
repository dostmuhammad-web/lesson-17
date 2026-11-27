import { useState } from "react";
import "./App.css";
import { useEffect } from "react";

function App() {
  let [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((respons) => respons.json())
      .then((data) => setUsers(data));
  }, []);

  console.log(users);

  return (
    <div className="app">
      {users.map((item) => {
        return (
          <div className="card" key={item.id}>
            <h1>Ism: {item.name}</h1>
            <h2>Yosh: {item.age}</h2>
            <p>Kasbi: {item.job}</p>
          </div>
        );
      })}
    </div>
  );
}

export default App;

// npm i json-server -g
// json-server --watch ./data/data.json