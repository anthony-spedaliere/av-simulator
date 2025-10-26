import React from "react";
import styled from "styled-components";
import GridLabels from "./GridLabels";

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(70, 1rem);
  grid-template-rows: repeat(70, 1rem);
  gap: 0;
  width: 70rem;
  height: 70rem;
  border: 1px solid #ddd;
  background-color: #f9f9f9;
`;

const GridCell = styled.div`
  width: 1rem;
  height: 1rem;
  border: 1px solid #eee;
  background-color: ${(props) => props.color || "white"};

  &:hover {
    background-color: ${(props) => props.color || "#e0e0e0"};
  }
`;

// Function to convert row label to index (reverse of generateRowLabel)
function rowLabelToIndex(rowLabel) {
  if (rowLabel.length === 1) {
    // Single letter: A-Z (0-25)
    return rowLabel.charCodeAt(0) - 65;
  } else {
    // Multi-letter: AA-ZZ, AAA-ZZZ, etc.
    const letter = rowLabel[0];
    const letterIndex = letter.charCodeAt(0) - 65;
    const length = rowLabel.length;

    // Calculate the index for multi-letter labels
    // AA-ZZ starts at index 26, AAA-ZZZ starts at index 52, etc.
    const baseIndex = 26; // Start of AA-ZZ
    const previousGroups = length - 2; // How many complete groups before this length
    const groupSize = 26; // Each group has 26 letters

    return baseIndex + previousGroups * groupSize + letterIndex;
  }
}

// Function to convert coordinates (row, col) to grid index
function coordinatesToIndex(row, col) {
  const rowIndex = rowLabelToIndex(row);
  const colIndex = col - 1; // Convert 1-based column to 0-based
  return rowIndex * 70 + colIndex;
}

// Function to convert index back to row label (same as generateRowLabel from GridLabels)
function indexToRowLabel(index) {
  if (index < 26) {
    // Single letters: A-Z
    return String.fromCharCode(65 + index);
  } else {
    // Multi-letter patterns: AA-ZZ, AAA-ZZZ, etc.
    const adjustedIndex = index - 26;
    const letterIndex = adjustedIndex % 26;
    const letter = String.fromCharCode(65 + letterIndex);
    const length = Math.floor(adjustedIndex / 26) + 2;
    return letter.repeat(length);
  }
}

// Function to generate all coordinates in a range
function generateRangeCoordinates(startCoord, endCoord) {
  const coordinates = [];

  // Parse start and end coordinates
  const [startRow, startCol] = startCoord.split(",");
  const [endRow, endCol] = endCoord.split(",");

  const startRowIndex = rowLabelToIndex(startRow.trim());
  const endRowIndex = rowLabelToIndex(endRow.trim());
  const startColIndex = parseInt(startCol.trim()) - 1;
  const endColIndex = parseInt(endCol.trim()) - 1;

  // Generate all coordinates in the range
  for (let row = startRowIndex; row <= endRowIndex; row++) {
    for (let col = startColIndex; col <= endColIndex; col++) {
      const rowLabel = indexToRowLabel(row);
      coordinates.push(`${rowLabel},${col + 1}`);
    }
  }

  return coordinates;
}

// Function to convert structures to index-color mapping
function parseStructures(structures) {
  const colorMap = {};

  if (structures && Array.isArray(structures)) {
    structures.forEach(({ coordinate, color }) => {
      if (coordinate && color) {
        // Check if it's a range (contains a colon)
        if (coordinate.includes(":")) {
          const [startCoord, endCoord] = coordinate.split(":");
          const rangeCoordinates = generateRangeCoordinates(
            startCoord.trim(),
            endCoord.trim()
          );

          // Color all cells in the range
          rangeCoordinates.forEach((coord) => {
            const [row, col] = coord.split(",");
            const index = coordinatesToIndex(row.trim(), parseInt(col.trim()));
            colorMap[index] = color;
          });
        } else {
          // Single cell
          const [row, col] = coordinate.split(",");
          const index = coordinatesToIndex(row.trim(), parseInt(col.trim()));
          colorMap[index] = color;
        }
      }
    });
  }

  return colorMap;
}

export default function Grid({ structures = [] }) {
  // Parse the structures to get cell colors
  const colorMap = parseStructures(structures);

  // Create array of cells for the grid (70 columns × 70 rows = 4900 cells)
  const cells = Array.from({ length: 70 * 70 }, (_, index) => (
    <GridCell key={index} color={colorMap[index]} />
  ));

  return (
    <GridLabels>
      <GridContainer>{cells}</GridContainer>
    </GridLabels>
  );
}
