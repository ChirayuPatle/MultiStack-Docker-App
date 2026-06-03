import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [message, setMessage] = useState(0);

  // calling api form backend
  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setMessage(data.message);
      })
      .catch((e) => {
        console.log("error in api call:", e);
      });
  }, []);

  return (
    <>
      <section>
        <h1>This is a learning tutorial</h1>
        <h2>Data {message}</h2>
      </section>
    </>
  );
}

export default App;
