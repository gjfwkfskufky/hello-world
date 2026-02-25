import React from "react";

import internalImage from "./images/download.jpg";

function App() {
  console.log("React app started");

  const userName = "John"; // Change this to your name

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card text-center shadow p-4" style={{ width: "25rem" }}>
        
        <h1 style={{ color: "#0d6efd", fontWeight: "bold" }}>
          Welcome to React Learning, {userName}
        </h1>

        {/* Internal Image */}
        <img
          src={internalImage}
          alt="Internal Welcome"
          className="img-fluid mx-auto d-block my-3"
          style={{ width: "200px" }}
        />

        {/* External Image */}
        <img
          src="https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp"
          alt="External React"
          className="img-fluid mx-auto d-block my-3"
        />

        <p className="text-muted">
          This is your first card with images and styles!
        </p>

      </div>
    </div>
  );
}

export default App;