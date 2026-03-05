import { useState } from "react";
import "./App.css";
import Swal from "sweetalert2"; 

function App() {
  const prompts = {
    Coding: [
      "Build a responsive dashboard UI using React with dark mode.",
      "Create a mini weather app that fetches real-time data from an API.",
      "Design a reusable modal component in React."
    ],
    UI_Design: [
      "Design a login page with neumorphism style.",
      "Create a modern landing page for a SaaS product."
    ],
    Writing: [
      "Write a short story about AI taking over creative jobs.",
      "Generate a blog post idea about productivity hacks."
    ],
    Startup: [
      "Create an app that gamifies daily habits.",
      "Build a platform to connect local freelancers with small businesses."
    ]
  };

  const gradients = [
    "linear-gradient(135deg, #FF6B6B, #FFD93D)",
    "linear-gradient(135deg, #6BCB77, #4D96FF)",
    "linear-gradient(135deg, #FF9F1C, #FFBF69)",
    "linear-gradient(135deg, #8338EC, #3A86FF)",
    "linear-gradient(135deg, #F72585, #7209B7)",
    "linear-gradient(135deg, #06D6A0, #118AB2)"
  ];

  const categories = Object.keys(prompts);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [currentPrompt, setCurrentPrompt] = useState(prompts[selectedCategory][0]);
  const [bgGradient, setBgGradient] = useState(gradients[0]);
  const [fade, setFade] = useState(false);
  const [pop, setPop] = useState(false);

  // Confetti effect
  const confettiEffect = () => {
    const colors = ["#FF595E", "#FFCA3A", "#8AC926", "#1982C4", "#6A4C93"];
    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.left = Math.random() * window.innerWidth + "px";
      confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 3000);
    }
  };

  const generateNew = () => {
    setFade(true);
    setTimeout(() => {
      const arr = prompts[selectedCategory];
      const random = arr[Math.floor(Math.random() * arr.length)];
      setCurrentPrompt(random);

      const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
      setBgGradient(randomGradient);

      setFade(false);
      setPop(true);
      setTimeout(() => setPop(false), 300);

      confettiEffect();
    }, 300);
  };

  const copyPrompt = () => {
    navigator.clipboard.writeText(currentPrompt);
    Swal.fire({
      title: "Copied!",
      text: "Prompt copied to clipboard 📋",
      icon: "success",
      timer: 1500,
      showConfirmButton: false
    });
  };

  return (
    <div className="App" style={{ background: bgGradient }}>
      <nav className="navbar">AI Prompt Generator</nav>

      <div className="category-buttons">
        {categories.map(cat => (
          <button
            key={cat}
            className={selectedCategory === cat ? "selected" : ""}
            onClick={() => {
              setSelectedCategory(cat);
              const firstPrompt = prompts[cat][0];
              setFade(true);
              setTimeout(() => {
                setCurrentPrompt(firstPrompt);
                const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
                setBgGradient(randomGradient);
                setFade(false);
                setPop(true);
                setTimeout(() => setPop(false), 300);
                confettiEffect();
              }, 300);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={`prompt-card ${fade ? "fade" : ""} ${pop ? "pop" : ""}`}>
        <p>{currentPrompt}</p>
        <div className="buttons">
          <button onClick={generateNew} className="hover-button">New Prompt</button>
          <button onClick={copyPrompt} className="hover-button">Copy Prompt</button>
        </div>
      </div>
    </div>
  );
}

export default App;