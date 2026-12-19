// Fallback game data for browsers that block fetch() when index.html is opened directly.
window.FABLET_FALLBACK_DATA = {
  frames: [
    {
      id: "FRM-001",
      image: "frames/FRM-001.jpg",
      type: "Movie",
      hint: "A sci-fi classic where choosing between two colored pills reveals the truth about reality."
    },
    {
      id: "FRM-002",
      image: "frames/FRM-002.jpg",
      type: "Movie",
      hint: "Explorers cross a wormhole to find a habitable planet, where mountains turn out to be waves."
    },
    {
      id: "FRM-003",
      image: "frames/FRM-003.jpg",
      type: "Movie",
      hint: "Heavy footsteps shake cups of water inside a stalled tour vehicle during a tropical storm."
    },
    {
      id: "FRM-004",
      image: "frames/FRM-004.jpg",
      type: "Movie",
      hint: "12 men, one room, one verdict, and a doubt that changes everything."
    },
    {
      id: "FRM-005",
      image: "frames/FRM-005.jpg",
      type: "Movie",
      hint: "An underground club, bare fists, and a reality nobody sees coming."
    }
  ],
  answers: {
    "FRM-001": { title: "The Matrix", year: 1999, aliases: ["matrix"] },
    "FRM-002": { title: "Interstellar", year: 2014, aliases: [] },
    "FRM-003": { title: "Jurassic Park", year: 1993, aliases: [] },
    "FRM-004": { title: "12 Angry Men", year: 1957, aliases: [] },
    "FRM-005": { title: "Fight Club", year: 1999, aliases: [] }
  }
};
