import { useState } from "react";

function App() {

  const phrases = [
    "Ante la duda las mas tetuda",
    "si no fuera pendejo, que seria?",
    "Disque me quiero graduar",
    "me rasca un riñon",
    "Aveces pienso",
    "Vivimos en una sociedad",
    "A que hora se acaba esta clase",
    "eso brad",
    "unas skirmish o que",
    "un sandwich de queso esta hecho por pan y queso"
  ];

  const people = [
    "Albert Einstein",
    "Isaac Newton",
    "Socrates",
    "Platon",
    "Aristoteles",
    "Nikola Tesla",
    "Elon Musk",
    "Cristiano Ronaldo",
    "Messi",
    "Joker",
    "Un random que me encontré por alla en la calle"
  ];

  const [quote, setQuote] = useState("");

  function generateQuote() {
    const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    const randomPerson = people[Math.floor(Math.random() * people.length)];

    setQuote(`"${randomPhrase}" — ${randomPerson}`);
  }

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh"
    }}>

      <div style={{
        textAlign: "center",
        fontFamily: "Arial"
      }}>

        <h1>Generador de Sabiduría</h1>

        <button
          onClick={generateQuote}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Crear Sabiduría
        </button>

        <p style={{
          marginTop: "40px",
          fontSize: "20px"
        }}>
          {quote}
        </p>

      </div>

    </div>
  );
}

export default App;