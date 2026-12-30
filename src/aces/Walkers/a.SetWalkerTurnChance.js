export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Set walker turn chance",
  displayText: "Set walker {0} turn chance to {1}",
  description: "Old version. Use Set walker setting instead.",
  params: [
    {
      id: "walkerId",
      name: "ID",
      desc: "ID of the walker to change.",
      type: "string",
      initialValue: '"main"',
    },
    {
      id: "chance",
      name: "Turn Chance",
      desc: "Probability from 0 to 1 that the walker considers turning each step.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (walkerId, chance) {
  this._setWalkerTurnChance(walkerId, chance);
}
