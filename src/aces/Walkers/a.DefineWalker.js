export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Define walker",
  displayText: "Define walker from {0}",
  description: "Old version. Use Add custom walker and Set walker setting instead.",
  params: [
    {
      id: "definition",
      name: "Definition",
      desc: "Walker Definition as a JSON string. Only id, startX and startY are required.",
      type: "string",
      initialValue: '"{\\"id\\":\\"main\\",\\"startX\\":0,\\"startY\\":0}"',
    },
  ],
};

export const expose = true;

export default function (definition) {
  this._defineWalker(definition);
}
