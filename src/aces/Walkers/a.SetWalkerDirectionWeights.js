export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Set walker direction chances",
  displayText: "Set walker {0} direction chances to {1}",
  description:
    "Make a walker prefer some directions. \"3,1,1,1\" goes in the first direction three times as often.",
  params: [
    {
      id: "walkerId",
      name: "Walker ID",
      desc: "The walker to change.",
      type: "string",
      initialValue: "\"main\"",
      autocompleteId: "walker-id",
    },
    {
      id: "weights",
      name: "Chances",
      desc: "One number for each direction, separated by commas. The first is the start angle, the rest go clockwise. 0 means never. Blank makes them all equal.",
      type: "string",
      initialValue: "\"\"",
    },
  ],
};

export const expose = true;

export default function (walkerId, weights) {
  this._setWalkerDirectionWeights(walkerId, weights);
}
