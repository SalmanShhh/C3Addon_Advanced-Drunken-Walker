export const config = {
  highlight: false,
  isDeprecated: false,
  isTrigger: true,
  listName: "On walker stepped",
  displayText: "On walker {0} stepped",
  description:
    "Triggers after each step made with Step walkers. Run walkers does not trigger this.",
  params: [
    {
      id: "walkerId",
      name: "Walker ID",
      desc: "The walker to wait for. Leave blank for any.",
      type: "string",
      initialValue: "\"\"",
      autocompleteId: "walker-id",
    },
  ],
};

export const expose = true;

export default function (walkerId) {
  return this._walkerFilterMatches(walkerId);
}
