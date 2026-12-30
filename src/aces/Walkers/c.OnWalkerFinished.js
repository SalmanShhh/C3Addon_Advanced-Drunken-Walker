export const config = {
  highlight: false,
  isDeprecated: false,
  isTrigger: true,
  listName: "On walker finished",
  displayText: "On walker {0} finished",
  description:
    "Triggers when one walker has no steps left. CurX and CurY are where it ended, a good place for an exit.",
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
