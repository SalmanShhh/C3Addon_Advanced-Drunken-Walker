export const config = {
  highlight: true,
  isDeprecated: false,
  returnType: "string",
  description:
    "The whole map as text, for a quick look in a Text object. \".#\" shows value 0 as a dot and value 1 as #.",
  params: [
    {
      id: "characters",
      name: "Characters",
      desc: "One character for each value, starting with value 0.",
      type: "string",
    },
  ],
};

export const expose = true;

export default function (characters) {
  return this._asText(characters);
}
