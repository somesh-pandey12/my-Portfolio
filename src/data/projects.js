// Cards appear in this order. Empty links stay hidden.
// To use a screenshot, place it in public/projects/ and set image to "/projects/filename.webp".
export const projects = [
  {
    title: "TruthLens",
    type: "AI · Fact-checking",
    description:
      "Check a news claim or social post and review the sources behind the assessment.",
    detail:
      "I connected the React interface to an Express API and a Flask service that analyzes text with TextBlob and Groq. When a claim appears false or remains unverified, readers can open the references and examine the evidence themselves.",
    tech: ["React", "Express", "Flask", "Groq", "TextBlob", "MongoDB", "Tailwind CSS"],
    repo: "https://github.com/somesh-pandey12/TruthLens-AI",
    live: "https://truth-lens-ai-pi-nine.vercel.app",
    image: "",
    art: "News",
  },
  {
    title: "FoodVerse",
    type: "Full stack · Food ordering",
    description:
      "Browse the menu, manage a cart, place an order and revisit past orders.",
    detail:
      "I built the cart and checkout flow in React and connected it to a Node.js API using Express. The API saves orders in MongoDB so customers can return to their order history after checkout.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    repo: "https://github.com/somesh-pandey12/FoodVerse-MERN-App",
    live: "https://food-verse-mern-app.vercel.app",
    image: "",
    art: "food",
  },
  {
    title: "YouTube Watch Party",
    type: "Real-time apps · Video",
    description:
      "Join a private room and watch YouTube videos in sync with other viewers.",
    detail:
      "I used Socket.IO to send playback events between browsers and the YouTube IFrame API to apply those events to each player. Room permissions determine which controls hosts, moderators and participants can use.",
    tech: ["React", "Socket.IO", "Node.js", "YouTube IFrame API", "Express", "MongoDB"],
    repo: "https://github.com/somesh-pandey12/youtube-watch-party",
    live: "https://youtube-watch-party-alpha.vercel.app",
    image: "",
    art: "play",
  },
  {
    title: "PadhLoo",
    type: "AI based study platform",
    description:
      "Learn, practise and revise in one place",
    detail:
      "PadhLoo is a full-stack study web app for school, B.Tech, GATE and UPSC students. It brings doubt solving, practice and revision together, and answers in English, Hindi or Hinglish.",
    tech: ["React · Vite · Tailwind CSS · Node.js · Express · MongoDB Atlas · Groq API · Vercel · Render"],
    repo: "https://github.com/somesh-pandey12/my-Portfolio",
    live: "https://somesh-pandey-dev.vercel.app",
    image: "",
    art: "Study",
  },
];
