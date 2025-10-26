// Structure management and generation functions

// Function to convert row index to row label
export function indexToRowLabel(index) {
  if (index < 26) {
    return String.fromCharCode(65 + index);
  } else {
    const adjustedIndex = index - 26;
    const letterIndex = adjustedIndex % 26;
    const letter = String.fromCharCode(65 + letterIndex);
    const length = Math.floor(adjustedIndex / 26) + 2;
    return letter.repeat(length);
  }
}

// Function to convert row label to index (same as in Grid.jsx)
export function rowLabelToIndex(rowLabel) {
  if (rowLabel.length === 1) {
    return rowLabel.charCodeAt(0) - 65;
  } else {
    const letter = rowLabel[0];
    const letterIndex = letter.charCodeAt(0) - 65;
    const length = rowLabel.length;
    const baseIndex = 26;
    const previousGroups = length - 2;
    const groupSize = 26;
    return baseIndex + previousGroups * groupSize + letterIndex;
  }
}

// Function to parse coordinate range to get all covered cells
export function parseCoordinateRange(coordinate) {
  const cells = [];

  if (coordinate.includes(":")) {
    // Range format
    const [startCoord, endCoord] = coordinate.split(":");
    const [startRow, startCol] = startCoord.split(",");
    const [endRow, endCol] = endCoord.split(",");

    const startRowIndex = rowLabelToIndex(startRow.trim());
    const endRowIndex = rowLabelToIndex(endRow.trim());
    const startColIndex = parseInt(startCol.trim()) - 1;
    const endColIndex = parseInt(endCol.trim()) - 1;

    for (let row = startRowIndex; row <= endRowIndex; row++) {
      for (let col = startColIndex; col <= endColIndex; col++) {
        cells.push(`${row},${col}`);
      }
    }
  } else {
    // Single cell format
    const [row, col] = coordinate.split(",");
    const rowIndex = rowLabelToIndex(row.trim());
    const colIndex = parseInt(col.trim()) - 1;
    cells.push(`${rowIndex},${colIndex}`);
  }

  return cells;
}

// Function to check if a charging tower position conflicts with existing structures
export function hasConflict(towerRow, towerCol, existingStructures) {
  // Check all cells that the 5x5 tower would occupy, plus adjacent cells
  // We check from towerRow-1 to towerRow+5 and towerCol-1 to towerCol+5
  // This creates a 1-cell buffer around the tower
  for (let r = towerRow - 1; r < towerRow + 6; r++) {
    for (let c = towerCol - 1; c < towerCol + 6; c++) {
      // Skip if outside grid bounds
      if (r < 0 || r >= 70 || c < 0 || c >= 70) continue;

      const cellKey = `${r},${c}`;

      // Check if this cell is occupied by any existing structure
      for (const structure of existingStructures) {
        const structureCells = parseCoordinateRange(structure.coordinate);
        if (structureCells.includes(cellKey)) {
          return true;
        }
      }
    }
  }
  return false;
}

// Function to generate charging tower coordinates
export function generateChargingTowers(existingStructures) {
  const towers = [];
  let towerNumber = 1;

  // Place towers every 11 spaces, starting from row 6, column 6
  // This ensures they're spaced properly and don't overlap with existing structures
  for (let row = 5; row < 70; row += 11) {
    for (let col = 5; col < 70; col += 11) {
      // Skip if too close to edges (need 5x5 space)
      if (row + 4 >= 70 || col + 4 >= 70) continue;

      // Skip if this position conflicts with existing structures
      if (hasConflict(row, col, existingStructures)) continue;

      const startRowLabel = indexToRowLabel(row);
      const endRowLabel = indexToRowLabel(row + 4);

      towers.push({
        coordinate: `${startRowLabel},${col + 1}:${endRowLabel},${col + 5}`,
        color: "#2d5a27",
        label: `Charging Tower ${towerNumber}`,
        type: "charging-tower",
        id: `CT-00${towerNumber}`,
      });

      towerNumber++;
    }
  }

  return towers;
}

// Define existing structures
export const existingStructures = [
  // Delivery Hubs
  {
    coordinate: "III,66:RRR,70",
    color: "green",
    label: "Delivery Hub A",
    type: "hub",
    id: "H-A",
  },
  {
    coordinate: "III,1:RRR,5",
    color: "blue",
    label: "Delivery Hub B",
    type: "hub",
    id: "H-B",
  },
  {
    coordinate: "A,1:J,5",
    color: "orange",
    label: "Delivery Hub C",
    type: "hub",
    id: "H-C",
  },
  {
    coordinate: "A,66:J,70",
    color: "red",
    label: "Delivery Hub D",
    type: "hub",
    id: "H-D",
  },

  // Delivery Locations
  {
    coordinate: "NNN,35:RRR,55",
    color: "#8e8888",
    label: "Delivery Location 1",
    type: "delivery-location",
    id: "DL-001",
  },
  {
    coordinate: "NNN,15:RRR,34",
    color: "#494444",
    label: "Delivery Location 2",
    type: "delivery-location",
    id: "DL-002",
  },
  {
    coordinate: "JJ,1:XX,5",
    color: "#8e8888",
    label: "Delivery Location 3",
    type: "delivery-location",
    id: "DL-003",
  },
  {
    coordinate: "U,1:II,5",
    color: "#494444",
    label: "Delivery Location 4",
    type: "delivery-location",
    id: "DL-004",
  },
  {
    coordinate: "A,15:E,34",
    color: "#8e8888",
    label: "Delivery Location 5",
    type: "delivery-location",
    id: "DL-005",
  },
  {
    coordinate: "A,35:E,55",
    color: "#494444",
    label: "Delivery Location 6",
    type: "delivery-location",
    id: "DL-006",
  },
  {
    coordinate: "U,66:II,70",
    color: "#8e8888",
    label: "Delivery Location 7",
    type: "delivery-location",
    id: "DL-007",
  },
  {
    coordinate: "JJ,66:XX,70",
    color: "#494444",
    label: "Delivery Location 8",
    type: "delivery-location",
    id: "DL-008",
  },
];

// Function to generate all structures
export function generateAllStructures() {
  const chargingTowers = generateChargingTowers(existingStructures);

  return [...existingStructures, ...chargingTowers];
}
