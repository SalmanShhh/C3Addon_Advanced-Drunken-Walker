export const config = {
  highlight: false,
  isDeprecated: false,
  isAsync: false,
  listName: "Remove walker",
  displayText: "Remove walker {0}",
  description:
    "Remove a walker. The cells it has already dug stay.",
  params: [
    {
      id: "walkerId",
      name: "Walker ID",
      desc: "The walker to remove.",
      type: "string",
      initialValue: "\"main\"",
      autocompleteId: "walker-id",
    },
  ],
};

export const expose = true;

export default function (walkerId) {
  this._removeWalker(walkerId);
}
