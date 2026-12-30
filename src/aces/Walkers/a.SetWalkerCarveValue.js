export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Set walker carve value",
  displayText: "Set walker {0} carve value to {1}",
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
      id: "value",
      name: "Carve Value",
      desc: "The integer written into every cell the walker visits from now on.",
      type: "number",
      initialValue: "1",
    },
  ],
};

export const expose = true;

export default function (walkerId, value) {
  this._setWalkerCarveValue(walkerId, value);
}
