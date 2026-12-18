// Shared question list: edit wording here and both pages update.
window.IVZ_CONFIG = {
  // Paste your Google Apps Script Web app URL here (ends in /exec). Leave empty for demo mode.
  ENDPOINT_URL: "",
  TEAMS: ["Team A", "Team B", "Team C"],
  SCALE: [
    { id: "q1", text: "How much did you enjoy taking part in the iVistaz AI Creative Cup?", lo: "Not at all", hi: "Loved it", short: "Enjoyment" },
    { id: "q2", text: "The theme was “It was never AI vs You.” How well did the competition show that AI amplifies your thinking rather than replacing it?", lo: "Not at all", hi: "Completely", short: "Theme landed" },
    { id: "q3", text: "How much did you feel that you were in control, steering the AI, rather than the AI steering you?", lo: "AI was in control", hi: "I was fully in control", short: "In control" },
    { id: "q4", text: "How confident do you now feel using AI tools like ChatGPT, Claude and Perplexity in your everyday work?", lo: "Not confident", hi: "Very confident", short: "AI confidence" },
    { id: "q5", text: "How clear were the brief, rules and judging criteria?", lo: "Not clear", hi: "Very clear", short: "Clarity" },
    { id: "q6", text: "How keen would you be to take part in another competition like this?", lo: "Not keen", hi: "Count me in", short: "Do it again" }
  ],
  OPEN: [
    { id: "q7", text: "What did you learn from this competition?", short: "What I learned" },
    { id: "q8", text: "What could have been improved?", short: "Improvements" },
    { id: "q9", text: "Anything else you would like to share or suggest?", short: "Other suggestions" }
  ]
};
