export const config = {
  highlight: false,
  isDeprecated: false,
  returnType: "string",
  description:
    "The tag of the current mark or walker.",
  params: [],
};

export const expose = true;

export default function () {
  return this._curTag();
}
