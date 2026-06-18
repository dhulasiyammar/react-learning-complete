import dolphin from "./images/dolphin.jpg";
import lobster from "./images/lobster.jpg";
import starfish from "./images/starfish.jpg";

export const animals = {
  dolphin: {
    image: dolphin,
    facts: [
      "Dolphins have been shown to give distinct names to each other!",
      "Dolphins are known to display their own culture!",
      "Dolphins have two stomachs!",
    ],
  },
  lobster: {
    image: lobster,
    facts: [
      "Lobsters taste with their legs!",
      "Lobsters chew with their stomachs!",
      "Lobsters can live as long as 100 years.",
    ],
  },
  starfish: {
    image: starfish,
    facts: [
      "Starfish can have up to 40 arms!",
      "Starfish have no brain and no blood!",
      "Starfish can regenerate their own arms!",
    ],
  },
};

export default animals;
