export const config = {
  highlight: true,
  isDeprecated: false,
  isAsync: false,
  listName: "Draw cells to tilemap",
  displayText: "Draw cells with value {0} on {1} as tile {2}",
  description:
    "Set a tile on a Tilemap for every cell that has a value. Use it once for each value, such as floor, wall and water.",
  params: [
    {
      id: "value",
      name: "Value",
      desc: "Cells with this value are drawn.",
      type: "number",
      initialValue: "1",
    },
    {
      id: "tilemap",
      name: "Tilemap",
      desc: "The Tilemap to draw on.",
      type: "object",
      allowedPluginIds: ["Tilemap"],
    },
    {
      id: "tile",
      name: "Tile",
      desc: "The tile number, as shown in the Tilemap Bar. -1 erases the tile.",
      type: "number",
      initialValue: "0",
    },
  ],
};

export const expose = true;

export default function (value, tilemap, tile) {
  this._drawCellsToTilemap(value, tilemap, tile);
}
