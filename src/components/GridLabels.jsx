import React from "react";
import styled from "styled-components";

const GridWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const TopSection = styled.div`
  display: flex;
  align-items: flex-start;
`;

const EmptyCorner = styled.div`
  width: 2rem;
  height: 1rem;
  background-color: #f0f0f0;
  border: 1px solid #ddd;
`;

const ColumnLabelsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(70, 1rem);
  gap: 0;
`;

const ColumnLabel = styled.div`
  width: 1rem;
  height: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: bold;
  color: #666;
  background-color: #f0f0f0;
  border: 1px solid #ddd;
`;

const BottomSection = styled.div`
  display: flex;
  align-items: flex-start;
`;

const RowLabelsContainer = styled.div`
  display: grid;
  grid-template-rows: repeat(70, 1rem);
  gap: 0;
`;

const RowLabel = styled.div`
  width: 2rem;
  height: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: bold;
  color: #666;
  background-color: #f0f0f0;
  border: 1px solid #ddd;
`;

// Function to generate row labels (A-Z, AA-ZZ, AAA-ZZZ, etc.)
function generateRowLabel(index) {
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

export default function GridLabels({ children }) {
  // Create array of row labels
  const rowLabels = Array.from({ length: 70 }, (_, index) => (
    <RowLabel key={index}>{generateRowLabel(index)}</RowLabel>
  ));

  // Create array of column labels (1, 2, 3, ..., 70)
  const columnLabels = Array.from({ length: 70 }, (_, index) => (
    <ColumnLabel key={index}>{index + 1}</ColumnLabel>
  ));

  return (
    <GridWrapper>
      <TopSection>
        <EmptyCorner />
        <ColumnLabelsContainer>{columnLabels}</ColumnLabelsContainer>
      </TopSection>
      <BottomSection>
        <RowLabelsContainer>{rowLabels}</RowLabelsContainer>
        {children}
      </BottomSection>
    </GridWrapper>
  );
}
