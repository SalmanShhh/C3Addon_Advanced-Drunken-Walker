export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Set walker steps",
  displayText: "Set walker {0} steps to {1}",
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
      id: "steps",
      name: "Steps",
      desc: "The walker's new remaining step budget.",
      type: "number",
      initialValue: "400",
    },
  ],
};

export const expose = true;

export default function (walkerId, steps) {
  this._setWalkerSteps(walkerId, steps);
}
