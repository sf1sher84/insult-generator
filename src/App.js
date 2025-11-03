import React, { useState } from "react";

function App() {
  const [insult, setInsult] = useState("");

  // Local array of funny, harmless Italian Greyhound insults
  const greyhoundInsults = [
    "Oh great, another zoomies session. Slow down, drama queen!",
    "Nice try showing off those long legs… you almost looked fast.",
    "Did you really think you could catch that squirrel? Cute.",
    "Your elegance is unmatched… by a wet noodle.",
    "You call that a bark? I've heard better from a teacup!",
    "Look at you strutting… like a tiny, fragile superhero.",
    "Nap time already? You're supposed to be athletic, not lazy!",
    "Trying to intimidate the cat? Bold… but tiny.",
    "Oh, the dignity! Wait, did you just trip over your own paws?",
    "Such a fierce face… for a dog smaller than my shoe!"
  ];

  const getRandomInsult = () => {
    const randomIndex = Math.floor(Math.random() * greyhoundInsults.length);
    setInsult(greyhoundInsults[randomIndex]);
  };

  // Background image URL
  const backgroundImage =
    "https://www.pawtracks.com/wp-content/uploads/sites/2/2022/04/italian-greyhound-against-white-background.jpg";

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Comic Sans MS', cursive, sans-serif",
        padding: "20px",
        position: "relative",
      }}
    >
      {/* Overlay for readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          zIndex: 1,
        }}
      ></div>

      {/* Content */}
      <div
        style={{
          zIndex: 2,
          textAlign: "center",
          color: "#fff",
          maxWidth: "700px",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            textShadow: "2px 2px 4px rgba(0,0,0,0.6)",
            marginBottom: "20px",
          }}
        >
          Italian Greyhound Insult Generator 😈🐾
        </h1>

        <button
          onClick={getRandomInsult}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            borderRadius: "25px",
            border: "none",
            cursor: "pointer",
            background: "#ff6f91",
            color: "#fff",
            fontWeight: "bold",
            boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
            transition: "transform 0.2s",
            marginBottom: "30px",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          Insult the Greyhound
        </button>

        {insult && (
          <div
            style={{
              background: "rgba(255, 255, 255, 0.85)",
              borderRadius: "15px",
              padding: "20px",
              fontSize: "1.5rem",
              color: "#333",
              textAlign: "center",
              boxShadow: "0 8px 16px rgba(0,0,0,0.3)",
            }}
          >
            {insult}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
