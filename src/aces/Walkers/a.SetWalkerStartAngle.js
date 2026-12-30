export const config = {
  highlight: false,
  isDeprecated: true,
  isAsync: false,
  listName: "Set walker start angle",
  displayText: "Set walker {0} start angle to {1}",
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
      id: "angle",
      name: "Start Angle",
      desc: "Angle in degrees the direction set is anchored at. 0 is right, 90 is down.",
      type: "number",
      initialValue: "0",
    },
  ],
};

export const expose = true;

export default function (walkerId, angle) {
  this._setWalkerStartAngle(walkerId, angle);
}
