import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [joke, setJoke] = useState("Loading a joke for you...")
  const [loading, setLoading] = useState(true)

  function getJoke() {
    setLoading(true)
    fetch("https://official-joke-api.appspot.com/random_joke")
      .then((response) => response.json())
      .then((data) => {
        if (data.setup) {
          setJoke(data.setup + " ... " + data.punchline)
        } else {
          setJoke(data.joke)
        }
        setLoading(false)
      })
  }

  useEffect(() => {
    getJoke()
  }, [])

  return (
    <div className="card">
      <div className="emoji">😂</div>
      <h1>Random Joke Generator</h1>
      <p className={loading ? "joke-text loading" : "joke-text"}>
        {joke}
      </p>
      <button className="new-joke-btn" onClick={getJoke}>
        🎲 New Joke
      </button>
    </div>
  )
}

export default App