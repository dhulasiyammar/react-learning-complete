import animals from "./animals";
import React from "react";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: "",
    };
  }

  render() {
    const { title } = this.state;

    const background = (
      <img className="background" src="/images/ocean.jpg" alt="ocean" />
    );

    const displayFact = (event) => {
      const animal = event.target.alt;
      const index = Math.floor(Math.random() * animals[animal].facts.length);
      const funFact = animals[animal].facts[index];
      const p = document.getElementById("fact");
      p.innerHTML = funFact;
    };

    const showBackground = true;

    const images = [];
    for (const animal in animals) {
      images.push(
        <img
          key={animal}
          className="animal"
          alt={animal}
          src={animals[animal].image}
          aria-label={animal}
          role="button"
          onClick={displayFact}
          onMouseOver={displayFact}
        />,
      );
    }

    const animalFacts = (
      <div>
        <h1>{title === "" ? "Click an animal for a fun fact" : title}</h1>
        {!showBackground && background}
        <div className="animals">{images}</div>
        <p id="fact"></p>
      </div>
    );

    return <div className="App">{animalFacts}</div>;
  }
}

export default App;
