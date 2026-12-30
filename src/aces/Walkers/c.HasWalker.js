export const config = {
  highlight: false,
  isDeprecated: false,
  listName: "Walker exists",
  displayText: "Walker {0} exists",
  description:
    "True if there is a walker with this ID.",
  params: [
    {
      id: "walkerId",
      name: "Walker ID",
      desc: "The ID to look for.",
      type: "string",
      initialValue: "\"main\"",
      autocompleteId: "walker-id",
    },
  ],
};

export const expose = true;

export default function (walkerId) {
  return this._hasWalker(walkerId);
}
