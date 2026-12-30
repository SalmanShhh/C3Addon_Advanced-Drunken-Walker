export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Inject random",
  displayText: "Inject random value {0}",
  description: "Old version. Use Set seed instead.",
  params: [
    {
      id: "value",
      name: "Value",
      desc: "A value between 0 and 1.",
      type: "number",
      initialValue: "0",
    },
  ],
};

export const expose = true;

export default function (value) {
  this._injectRandom(value);
}
