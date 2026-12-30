export const config = {
  highlight: false,
  isDeprecated: false,
  isTrigger: true,
  listName: "On cell changed",
  displayText: "On cell changed",
  description:
    "Triggers for each cell that changes while walkers run, or with Grow cells and Outline cells. For big maps, For each cell in On generation complete is faster.",
  params: [],
};

export const expose = true;

export default function () {
  return true;
}
