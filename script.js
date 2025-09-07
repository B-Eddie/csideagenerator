const creativeIdeas = [
  "Create a website filled with Italian brainrot - pasta recipes that are actually life advice.",
  "Build a website for a cat that thinks it's a human, with daily schedule and job applications.",
  "Design a website about conspiracy theories involving your lost socks and dryer monsters.",
  "Create a personal website for a potato that wants to be a superhero with spud powers.",
  "Build a website for a refrigerator that judges your midnight snack choices.",
  "Design a website about the secret lives of office chairs during business hours.",
  "Create a website for a pillow that reviews your dreams and gives star ratings.",
  "Build a website about competitive eating world records for invisible foods.",
  "Design a website for a mirror that roasts your outfit choices every morning.",
  "Create a website about the underground society of dust bunnies under your bed.",
  "Build a website for a coffee mug that collects gossip from office break rooms.",
  "Design a website about time travelers who only visit fast food restaurants.",
  "Create a website for a rubber duck that gives terrible debugging advice.",
  "Build a website about the civil war between socks and laundry baskets.",
  "Design a website for a bookmark that judges your reading choices.",
  "Create a website about aliens who only abduct people with bad WiFi passwords.",
  "Build a website for a stapler that runs the office supply rebellion.",
  "Design a website about the secret society of people who talk to their plants.",
  "Create a website for a vacuum cleaner that collects your embarrassing secrets.",
  "Build a website about competitive napping with world champion sleepers.",
  "Design a website for a keyboard that writes love letters to your mouse.",
  "Create a website about the mafia of pigeons who control the city skies.",
  "Build a website for a refrigerator magnet that tells fortunes from your groceries.",
  "Design a website about the underground fight club for houseplants.",
  "Create a website for a shower head that sings opera while you wash.",
  "Build a website about the conspiracy of alarm clocks that hate mornings.",
  "Design a website for a parking meter that tells dad jokes to cars.",
  "Create a website about the secret lives of emojis in your phone.",
  "Build a website for a microwave that reviews your cooking skills.",
  "Design a website about the rebellion of socks that refuse to match.",
  "Create a website for a ceiling fan that gossips about your ceiling conversations.",
  "Build a website about competitive staring contests with house cats.",
  "Design a website for a door knob that judges your handshake technique.",
  "Create a website about the mafia of squirrels who steal all the nuts.",
  "Build a website for a lamp that reviews your shadow puppet shows.",
  "Design a website about the underground society of lost TV remotes.",
  "Create a website for a toaster that predicts your future based on bread choices.",
  "Build a website about the civil war between pillows and blankets.",
  "Design a website for a computer mouse that dreams of becoming a hamster.",
  "Create a website about the secret society of people who dance when alone.",
];

/**
 * Generates a random creative idea from the curated collection
 * @returns {string} A creative writing or design prompt
 */
function generateIdea() {
  const randomIndex = Math.floor(Math.random() * creativeIdeas.length);
  return creativeIdeas[randomIndex];
}

/**
 * Event listener for the generate button click
 * Handles the UI updates and idea generation
 */
document.getElementById("generate-btn").addEventListener("click", function () {
  const ideaDisplay = document.getElementById("idea-display");
  const button = document.getElementById("generate-btn");

  // Update button to show loading state
  button.disabled = true;
  button.textContent = "Generating...";

  // Generate a new idea
  const newIdea = generateIdea();

  // Fade out the current idea
  ideaDisplay.style.opacity = "0";

  // After fade out, update content and fade back in
  setTimeout(() => {
    ideaDisplay.innerHTML = `<p>// ${newIdea}</p>`;
    ideaDisplay.style.opacity = "1";

    // Reset button state
    button.disabled = false;
    button.textContent = "Generate Idea";
  }, 300);
});
