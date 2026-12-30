<img src="./src/icon.svg" width="100" /><br>
# Advanced Drunken Walkers
<i>Makes random caves, corridors, rivers and islands for you, and picks good places for coins, enemies and exits. Draw the map with a Tilemap or any object. The same seed always makes the same map.</i> <br>
### Version 1.3.0.0

[<img src="https://placehold.co/200x50/4493f8/FFF?text=Download&font=montserrat" width="200"/>](https://github.com/SalmanShhh/C3Addon_Advanced-Drunken-walker/releases/download/salmanshh_advdrunkenwalkers-1.3.0.0.c3addon/salmanshh_advdrunkenwalkers-1.3.0.0.c3addon)
<br>
<sub> [See all releases](https://github.com/SalmanShhh/C3Addon_Advanced-Drunken-walker/releases) </sub> <br>

#### What's New in 1.3.0.0
- **Added:** - Example project with ten small scenes, one for each feature, and a level in the style of Nuclear Throne.
- **Added:** - Create grid from tilemap: the grid gets its size and position from a Tilemap in your layout.
- **Added:** - Create objects at marks: creates coins, enemies and more in one action.
- **Added:** - For each cell and For each mark, with CurX, CurY, CurLayoutX, CurLayoutY, CurValue and CurTag. No more loops with indexes.
- **Added:** - Set walker setting: one action for every setting of a walker.
- **Added:** - Run walkers and Step walkers can use an ID, a tag, or blank for all walkers.
- **Added:** - LayoutToCellX and LayoutToCellY expressions.
- **Added:** - Mistakes, such as a wrong walker ID, are shown in the browser console in every preview.
- **Added:** - Walker IDs and tags autocomplete.
- **Changed:** - Plainer names and descriptions, such as Grow cells instead of Dilate cells.
- **Changed:** - Fewer actions, conditions and expressions to choose from: 52 instead of 66.
- **Changed:** - The old versions are hidden but still work, so existing projects do not need changes. The same seed still makes the same map.
- **Changed:** - New walkers start in the middle of the grid.
- **Changed:** - Shorter, rewritten guide in plain language.
- **Fixed:** - On walker finished no longer triggers for the wrong walker when another event runs a walker inside it.
- **Fixed:** - The example download link in the README.

<sub>[View full changelog](#changelog)</sub>

---
<b><u>Author:</u></b> SalmanShh <br>
<sub>Made using [CAW](https://marketplace.visualstudio.com/items?itemName=skymen.caw) </sub><br>

## Table of Contents
- [Usage](#usage)
- [Examples Files](#examples-files)
- [Properties](#properties)
- [Actions](#actions)
- [Conditions](#conditions)
- [Expressions](#expressions)
---
## Usage
To build the addon, run the following commands:

```
npm i
npm run build
```

To run the dev server, run

```
npm i
npm run dev
```

## Examples Files
| Images | Description | Download |
| --- | --- | --- |
| <img src="./examples/Advanced Drunken Walkers Example 10 Shooter.png" width="100" /><img src="./examples/Advanced Drunken Walkers Example 2 Shapes.png" width="100" /><img src="./examples/Advanced Drunken Walkers Example 3 Walls.png" width="100" /><img src="./examples/Advanced Drunken Walkers Example 4 Layers.png" width="100" /><img src="./examples/Advanced Drunken Walkers Example 5 Coins.png" width="100" /><img src="./examples/Advanced Drunken Walkers Example 6 Watch.png" width="100" /><img src="./examples/Advanced Drunken Walkers Example 7 Seeds.png" width="100" /><img src="./examples/Advanced Drunken Walkers Example 8 Settings.png" width="100" /><img src="./examples/Advanced Drunken Walkers Example 9 Sprites.png" width="100" /><img src="./examples/Advanced Drunken Walkers Example.png" width="100" /> | Advanced Drunken Walkers Example | [<img src="https://placehold.co/120x30/4493f8/FFF?text=Download&font=montserrat" width="120"/>](https://github.com/SalmanShhh/C3Addon_Advanced-Drunken-walker/raw/refs/heads/main/examples/Advanced%20Drunken%20Walkers%20Example.c3p) |
|  | Drunken Walker Example | [<img src="https://placehold.co/120x30/4493f8/FFF?text=Download&font=montserrat" width="120"/>](https://github.com/SalmanShhh/C3Addon_Advanced-Drunken-walker/raw/refs/heads/main/examples/Drunken%20Walker%20Example.c3p) |

---
## Properties
| Property Name | Description | Type |
| --- | --- | --- |
| Grid width | How many cells wide the map is. The grid is made for you when the layout starts. | integer |
| Grid height | How many cells high the map is. The grid is made for you when the layout starts. | integer |
| Max grid size | The biggest width or height allowed, to protect your game from a mistake in an expression. | integer |
| Cell size | The size of one cell in pixels. Use the tile size of your Tilemap. | integer |
| Grid X | X position in the layout of the left side of the grid. | float |
| Grid Y | Y position in the layout of the top of the grid. | float |
| Empty value | The value of every cell in a new grid, before walkers change it. | integer |
| Seed | The same seed always makes the same map. Leave blank for a different map every time. | text |
| Random source (old) | Leave this on Built-in. Injected is only for projects made with version 1.2 or older. | combo |
| Debug mode | Write what the walkers do to the browser console. Mistakes are always shown there in a preview, also without this. | check |


---
## Actions
| Action | Description | Params
| --- | --- | --- |
| Fill grid | Set every cell to one value. Use 0 to empty the grid. Walkers and marks are not removed. | Value             *(number)* <br> |
| Create grid | Start again with an empty grid. Removes all walkers and marks too. You only need this to make a new map, or to change the size. | Width             *(number)* <br>Height             *(number)* <br> |
| Create grid from tilemap | Start again with an empty grid that has the same position, size and tile size as a Tilemap in your layout. Removes all walkers and marks too. | Tilemap             *(object)* <br> |
| Grow cells | Make every area with a value bigger on all sides. Good for making tunnels wider. | Value             *(number)* <br>Amount             *(number)* <br> |
| Draw cells to tilemap | Set a tile on a Tilemap for every cell that has a value. Use it once for each value, such as floor, wall and water. | Value             *(number)* <br>Tilemap             *(object)* <br>Tile             *(number)* <br> |
| Outline cells | Set the empty cells around an area to another value. Good for putting walls around a floor. | Value             *(number)* <br>Outline value             *(number)* <br> |
| Set cell | Set the value of one cell. | X             *(number)* <br>Y             *(number)* <br>Value             *(number)* <br> |
| Set grid position | Move the grid to another place in the layout. Create grid from tilemap does this for you. | X             *(number)* <br>Y             *(number)* <br>Cell size             *(number)* <br> |
| Clear marks | Remove marks. Objects you created there are not destroyed. | Tag             *(string)* <br> |
| Create objects at marks | Create an object in the middle of each marked cell. | Tag             *(string)* <br>Object             *(object)* <br>Layer             *(layer)* <br> |
| Place marks along path | Follow the path a walker has taken and place marks on it. Good for coin trails. Run the walker first. | Walker ID             *(string)* <br>Tag             *(string)* <br>Every steps             *(number)* <br>Chance             *(number)* <br>Spacing             *(number)* <br> |
| Scatter marks | Pick random cells and remember them with a tag, such as "coin". Then use Create objects at marks. | Tag             *(string)* <br>Count             *(number)* <br>Cell value             *(number)* <br>Placement             *(combo)* <br>Spacing             *(number)* <br> |
| Inject random | Old version. Use Set seed instead. | Value             *(number)* <br> |
| Set random source | Old version. Use Set seed instead. | Source             *(combo)* <br> |
| Set seed | The same seed always makes the same map. Use it before Run walkers, for example for a daily level. | Seed             *(string)* <br> |
| Add custom walker | Add a walker with your own settings instead of a ready-made shape. Nothing happens until you use Run walkers. | Walker ID             *(string)* <br>Start X             *(number)* <br>Start Y             *(number)* <br>Steps             *(number)* <br>Directions             *(number)* <br>Max turn             *(number)* <br>Tag             *(string)* <br>Cell value             *(number)* <br> |
| Add walker | Add a walker that digs a ready-made shape. Nothing happens until you use Run walkers. | Walker ID             *(string)* <br>Shape             *(combo)* <br>Start X             *(number)* <br>Start Y             *(number)* <br>Tag             *(string)* <br>Cell value             *(number)* <br> |
| Define walker | Old version. Use Add custom walker and Set walker setting instead. | Definition             *(string)* <br> |
| Remove walker | Remove a walker. The cells it has already dug stay. | Walker ID             *(string)* <br> |
| Run walkers | Make the map: the walkers walk all their steps at once. Then On generation complete triggers. | Tag or ID             *(string)* <br> |
| Run walker | Old version. Use Run walkers with the ID instead. | ID             *(string)* <br> |
| Run walkers by tag | Old version. Use Run walkers with the tag instead. | Tag             *(string)* <br> |
| Set walker brush size | Old version. Use Set walker setting instead. | ID             *(string)* <br>Brush Size             *(number)* <br> |
| Set walker carve value | Old version. Use Set walker setting instead. | ID             *(string)* <br>Carve Value             *(number)* <br> |
| Set walker dig size | Old version. Use Set walker setting instead. | ID             *(string)* <br>Width             *(number)* <br>Depth             *(number)* <br> |
| Set walker direction chances | Make a walker prefer some directions. "3,1,1,1" goes in the first direction three times as often. | Walker ID             *(string)* <br>Chances             *(string)* <br> |
| Set walker setting | Change one setting of a walker, before or while it walks. | Walker ID             *(string)* <br>Setting             *(combo)* <br>Value             *(number)* <br> |
| Set walker start angle | Old version. Use Set walker setting instead. | ID             *(string)* <br>Start Angle             *(number)* <br> |
| Set walker steps | Old version. Use Set walker setting instead. | ID             *(string)* <br>Steps             *(number)* <br> |
| Set walker turn chance | Old version. Use Set walker setting instead. | ID             *(string)* <br>Turn Chance             *(number)* <br> |
| Step walkers | Walk only a few steps. Use it in Every tick or Every X seconds to watch the map being made. | Tag or ID             *(string)* <br>Steps             *(number)* <br> |


---
## Conditions
| Condition | Description | Params
| --- | --- | --- |
| For each cell | Repeat the event for every cell with a value. Use CurX, CurY, CurLayoutX and CurLayoutY to get the cell. | Value *(number)* <br> |
| Cell has value | True if the cell has this value. Always false outside the grid. | X *(number)* <br>Y *(number)* <br>Value *(number)* <br> |
| Cell is inside grid | True if there is a cell at this column and row. | X *(number)* <br>Y *(number)* <br> |
| For each mark | Repeat the event for every mark. Use CurX, CurY, CurLayoutX, CurLayoutY and CurTag to get the mark. | Tag *(string)* <br> |
| Cell has mark | True if there is a mark on the cell. | X *(number)* <br>Y *(number)* <br>Tag *(string)* <br> |
| On mark placed | Triggers for each mark placed by Scatter marks and Place marks along path. | Tag *(string)* <br> |
| Walker exists | True if there is a walker with this ID. | Walker ID *(string)* <br> |
| On cell changed | Triggers for each cell that changes while walkers run, or with Grow cells and Outline cells. For big maps, For each cell in On generation complete is faster. |  |
| On generation complete | Triggers when Run walkers is done, or when Step walkers finishes the last walker of a group. Draw your map and place objects here. | Tag or ID *(string)* <br> |
| On walker finished | Triggers when one walker has no steps left. CurX and CurY are where it ended, a good place for an exit. | Walker ID *(string)* <br> |
| On walkers by tag complete | Old version. Use On generation complete with the tag instead. | Tag *(string)* <br> |
| On walker stepped | Triggers after each step made with Step walkers. Run walkers does not trigger this. | Walker ID *(string)* <br> |


---
## Expressions
| Expression | Description | Return Type | Params
| --- | --- | --- | --- |
| CurLayoutX | X position in the layout of the middle of the current cell. Use it to create an object there. | number |  | 
| CurLayoutY | Y position in the layout of the middle of the current cell. Use it to create an object there. | number |  | 
| CurTag | The tag of the current mark or walker. | string |  | 
| CurValue | The value of the current cell in For each cell, For each mark and triggers such as On mark placed. | number |  | 
| CurX | The column of the current cell in For each cell, For each mark and triggers such as On mark placed. | number |  | 
| CurY | The row of the current cell in For each cell, For each mark and triggers such as On mark placed. | number |  | 
| AsText | The whole map as text, for a quick look in a Text object. ".#" shows value 0 as a dot and value 1 as #. | string | Characters *(string)* <br> | 
| CellToLayoutX | X position in the layout of the middle of a cell. | number | X *(number)* <br> | 
| CellToLayoutY | Y position in the layout of the middle of a cell. | number | Y *(number)* <br> | 
| CellValue | The value of a cell. Outside the grid this is the Empty value property. | number | X *(number)* <br>Y *(number)* <br> | 
| CountCells | How many cells have a value. | number | Value *(number)* <br> | 
| GetCellXByIndex | Old version. Use For each cell and CurX instead. | number | Value *(number)* <br>Index *(number)* <br> | 
| GetCellYByIndex | Old version. Use For each cell and CurY instead. | number | Value *(number)* <br>Index *(number)* <br> | 
| GridHeight | How many cells high the grid is. | number |  | 
| GridWidth | How many cells wide the grid is. | number |  | 
| LayoutToCellX | The column of the cell at an X position in the layout, such as Mouse.X. | number | X *(number)* <br> | 
| LayoutToCellY | The row of the cell at a Y position in the layout, such as Mouse.Y. | number | Y *(number)* <br> | 
| LayoutToX | Old version. Use LayoutToCellX instead. | number | X *(number)* <br> | 
| LayoutToY | Old version. Use LayoutToCellY instead. | number | Y *(number)* <br> | 
| NeighbourCount | How many of the 8 cells around a cell have a value. | number | X *(number)* <br>Y *(number)* <br>Value *(number)* <br> | 
| CountMarks | How many marks there are with a tag. "" counts all marks. | number | Tag *(string)* <br> | 
| GetMarkXByIndex | Old version. Use For each mark and CurX instead. | number | Tag *(string)* <br>Index *(number)* <br> | 
| GetMarkYByIndex | Old version. Use For each mark and CurY instead. | number | Tag *(string)* <br>Index *(number)* <br> | 
| MarkTag | Old version. Use CurTag instead. | string |  | 
| MarkX | Old version. Use CurX instead. | number |  | 
| MarkY | Old version. Use CurY instead. | number |  | 
| CurrentSeed | The seed of this map. Show or save it to make the same map again. | string |  | 
| CarvedValue | Old version. Use CurValue instead. | number |  | 
| CarvedX | Old version. Use CurX instead. | number |  | 
| CarvedY | Old version. Use CurY instead. | number |  | 
| WalkerAngle | The direction of the walker in degrees in On walker finished, On walker stepped and On cell changed. | number |  | 
| WalkerID | The ID of the walker in On walker finished, On walker stepped and On cell changed. | string |  | 
| WalkerStepsLeft | How many steps the walker has left in On walker finished, On walker stepped and On cell changed. | number |  | 
| WalkerTag | Old version. Use CurTag instead. | string |  | 
| WalkerX | Old version. Use CurX instead. | number |  | 
| WalkerY | Old version. Use CurY instead. | number |  | 


---
## Changelog

**2.0.0.0**
- **Added:** Create Grid now takes a negative width or height to mean "use the Grid Width / Grid Height property". The property-sized grid is still built automatically when the layout starts, so Create Grid is only needed for a different size. Add Walker now takes a Carve Value, so a walker can write any integer without dropping to a Define Walker JSON string, and the new Set Walker Carve Value action changes it on an existing walker - from On Walker Stepped it lets one walker lay down two materials along a single path.
- **Changed:** BREAKING: column/row wording is gone from the whole API. Grid size expressions are now GridWidth and GridHeight; every cell coordinate is X/Y - GetCellXByIndex, GetCellYByIndex, LayoutToX, LayoutToY, MarkX, MarkY, GetMarkXByIndex, GetMarkYByIndex, CarvedX, CarvedY, WalkerX, WalkerY. Action and condition parameters are renamed to X and Y (Add Walker takes Start X and Start Y), the Walker Definition JSON uses startX and startY, and savegames written by 1.0.0.0 no longer load.
- **Fixed:** Create Grid no longer treats a width or height of 0 as a silent request for the property default; it warns and falls back instead of leaving an unusable grid.

**1.3.0.0**
- **Added:** - Example project with ten small scenes, one for each feature, and a level in the style of Nuclear Throne.
- **Added:** - Create grid from tilemap: the grid gets its size and position from a Tilemap in your layout.
- **Added:** - Create objects at marks: creates coins, enemies and more in one action.
- **Added:** - For each cell and For each mark, with CurX, CurY, CurLayoutX, CurLayoutY, CurValue and CurTag. No more loops with indexes.
- **Added:** - Set walker setting: one action for every setting of a walker.
- **Added:** - Run walkers and Step walkers can use an ID, a tag, or blank for all walkers.
- **Added:** - LayoutToCellX and LayoutToCellY expressions.
- **Added:** - Mistakes, such as a wrong walker ID, are shown in the browser console in every preview.
- **Added:** - Walker IDs and tags autocomplete.
- **Changed:** - Plainer names and descriptions, such as Grow cells instead of Dilate cells.
- **Changed:** - Fewer actions, conditions and expressions to choose from: 52 instead of 66.
- **Changed:** - The old versions are hidden but still work, so existing projects do not need changes. The same seed still makes the same map.
- **Changed:** - New walkers start in the middle of the grid.
- **Changed:** - Shorter, rewritten guide in plain language.
- **Fixed:** - On walker finished no longer triggers for the wrong walker when another event runs a walker inside it.
- **Fixed:** - The example download link in the README.

**1.2.0.0**
- **Added:** - AsText expression: the grid as text, one character per cell, for instant visualisation in a Text object.
- **Added:** - Draw Cells To Tilemap action: sets a tile for every cell holding a value, replacing the paint loop.
- **Added:** - Add Walker From Preset action: registers a Cave, Corridors, River, Ore Vein, Lightning or Blob walker by name, using the Shape Recipes values.
- **Added:** - Set Walker Steps, Set Walker Turn Chance, Set Walker Brush Size and Set Walker Start Angle actions: every walker field is now reachable without a Define Walker JSON string.
- **Added:** - Debug Mode now also warns about the common mistakes behind an empty map: running with no walkers registered, running when every walker already finished, a tag that matches nothing, and a walker starting outside the grid.
- **Added:** - Add Example Project
- **Changed:** - Set walker steps sets the remaining budget and un-finishes a finished walker, so it can be topped up and run again.
- **Changed:** - Set walker start angle rotates the whole direction set; direction weights rotate with it.
- **Changed:** - Debug Mode property description now mentions the mistake warnings.

**1.1.0.0**
- **Added:** - Carve Value parameter on Add Walker (default 1), so a walker can write any integer without a Define Walker JSON string.
- **Added:** - New action Set walker carve value (ID, Carve Value), which applies from the walker's next step so already carved cells keep their old value.
- **Added:** - Create Grid accepts a negative width or height to mean "use the Grid Width / Grid Height property".
- **Added:** - AsText expression: the grid as text, one character per cell, for instant visualisation in a Text object.
- **Added:** - Draw Cells To Tilemap action: sets a tile for every cell holding a value, replacing the paint loop.
- **Added:** - Add Walker From Preset action: registers a Cave, Corridors, River, Ore Vein, Lightning or Blob walker by name, using the Shape Recipes values.
- **Added:** - Set Walker Steps, Set Walker Turn Chance, Set Walker Brush Size and Set Walker Start Angle actions: every walker field is now reachable without a Define Walker JSON string.
- **Added:** - Debug Mode now also warns about the common mistakes behind an empty map: running with no walkers registered, running when every walker already finished, a tag that matches nothing, and a walker starting outside the grid.
- **Changed:** - Grid size expressions: GridCols / GridRows are now GridWidth / GridHeight.
- **Changed:** - Cell coordinates are X/Y everywhere: GetCellXByIndex, GetCellYByIndex, LayoutToX, LayoutToY, MarkX, MarkY, GetMarkXByIndex, GetMarkYByIndex, CarvedX, CarvedY, WalkerX, WalkerY.
- **Changed:** - Action and condition params renamed to X and Y; Add Walker takes Start X and Start Y.
- **Changed:** - Walker Definition JSON uses startX and startY.
- **Changed:** - Docs now state that the property sized grid is built automatically at startup, so Create Grid is only needed for a different size.
- **Fixed:** - Create Grid no longer treats 0 as a silent request for the property default. It warns in debug mode and falls back, instead of leaving an unusable empty grid.

**1.0.0.0**
- **Added:** initial release

**0.0.0.0**
- **Added:** Initial release.
