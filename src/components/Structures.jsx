import React from "react";
import styled from "styled-components";

const StructureContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  background-color: #f9f9f9;
`;

const StructureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: 3px;
  background-color: white;
  border: 1px solid #eee;
`;

const ColorSwatch = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 3px;
  background-color: ${(props) => props.color};
  border: 1px solid #ccc;
`;

const StructureInfo = styled.div`
  flex: 1;
`;

const StructureLabel = styled.div`
  font-weight: bold;
  color: #333;
  margin-bottom: 2px;
`;

const StructureDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const StructureCoordinate = styled.div`
  font-size: 0.9em;
  color: #666;
  font-family: monospace;
`;

const StructureType = styled.div`
  font-size: 0.8em;
  color: #888;
  font-style: italic;
`;

const StructureId = styled.div`
  font-size: 0.8em;
  color: #555;
  font-weight: 500;
`;

export default function Structures({ structures = [] }) {
  return (
    <StructureContainer>
      <h3 style={{ margin: "0 0 10px 0", color: "#333" }}>Structures</h3>
      {structures.length === 0 ? (
        <div style={{ color: "#666", fontStyle: "italic" }}>
          No structures defined
        </div>
      ) : (
        structures.map((structure, index) => (
          <StructureItem key={structure.id || index}>
            <ColorSwatch color={structure.color} />
            <StructureInfo>
              <StructureLabel>{structure.label}</StructureLabel>
              <StructureDetails>
                <StructureCoordinate>
                  {structure.coordinate}
                </StructureCoordinate>
                {structure.type && (
                  <StructureType>Type: {structure.type}</StructureType>
                )}
                {structure.id && <StructureId>ID: {structure.id}</StructureId>}
              </StructureDetails>
            </StructureInfo>
          </StructureItem>
        ))
      )}
    </StructureContainer>
  );
}
