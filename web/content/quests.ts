// Quest content for the Community Poll project. The chain decides completion;
// this file only explains. Offline hints are shown when no AI provider answers.

export type QuestId = "understand" | "build" | "verify";

export type Quest = {
  id: QuestId;
  number: number;
  title: string;
  objective: string;
  youWillLearn: string[];
  whyItMatters: string;
  hints: string[];
};

export const QUESTS: Quest[] = [
  {
    id: "understand",
    number: 1,
    title: "Understand: explore a live realm",
    objective: "Read the Town Square poll, look at its code, and cast a real vote.",
    youWillLearn: [
      "A realm is a program on Gno.land that keeps its own data.",
      "Anyone can read a realm's code and its public page.",
      "Calling a realm's function is a transaction signed by your key.",
    ],
    whyItMatters:
      "Your poll app will work the same way. Seeing a live one first shows you what you're about to build.",
    hints: [
      "The page above is the realm's Render function: Gno.land turns its markdown into a web page.",
      "Open “View the code” and find the Vote function. Notice `cur.Previous().Address()`: that's how the realm knows who is voting.",
      "Each address can vote once. If it says you already voted, that's the realm protecting itself, and you can continue.",
    ],
  },
  {
    id: "build",
    number: 2,
    title: "Build: fix the bug and deploy your app",
    objective: "Your poll app lets the same person vote twice. Fix Vote so each address votes once, then deploy it to your own namespace.",
    youWillLearn: [
      "How a realm finds out who is calling: `cur.Previous().Address()`.",
      "Why Gno code returns errors instead of panicking.",
      "Deploying puts your code on-chain at gno.land/r/<your address>/…, and only you can deploy there.",
    ],
    whyItMatters: "A poll where one person can vote a hundred times isn't a poll. Checking who is calling is the most important habit in Gno.",
    hints: [
      "Look at Close: it already checks who is calling with `cur.Previous().Address()`. Vote needs the same idea.",
      "The Poll struct needs a way to remember who voted, for example a field `Voters map[address]bool`. Remember to create the map in CreatePoll.",
      "In Vote: get the voter's address, return an error if they already voted, otherwise remember them and count the vote.",
      "Return an error with `errors.New(\"...\")`. Don't use panic: when another realm calls your code, a panic undoes the whole transaction.",
    ],
  },
  {
    id: "verify",
    number: 3,
    title: "Verify: let the chain check your app",
    objective: "Ask the Questline realm to test your live app. It calls your functions for real, as two different voters.",
    youWillLearn: [
      "Realms can call other realms, passing functions as values.",
      "Verification on Gno is deterministic: the same code always gets the same result.",
    ],
    whyItMatters: "Nobody has to trust a screenshot. The chain itself records that your app works.",
    hints: [
      "The check creates a poll, tries a vote for an option that doesn't exist, votes once, tries to vote again, then votes from a second address.",
      "If “the same address voted twice” failed, your Vote doesn't remember voters yet. Go back to Quest 2.",
      "If “a different address could not vote” failed, your fix blocks everyone after the first vote. Track voters per address, not one flag for the whole poll.",
      "Fixed it? Deploy again in Quest 2. Gno apps can't be changed once deployed, so your fix becomes a new version (poll2, poll3…), and Register points Questline at it.",
    ],
  },
];

export const GLOSSARY: Record<string, string> = {
  realm: "A program on Gno.land that keeps its own data, like a tiny always-on server anyone can use.",
  "practice key": "A testnet key made in your browser. It signs your transactions. It holds only free test coins.",
  transaction: "A signed request to change something on the chain. Every one gets a hash you can look up.",
  testnet: "A practice version of Gno.land. Coins on it have no value.",
};
