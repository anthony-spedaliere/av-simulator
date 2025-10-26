import React from "react";
import styled from "styled-components";
import Grid from "../components/Grid";
import Logger from "../components/Logger";
import Structures from "../components/Structures";
import { generateAllStructures } from "../scripts/structures";

const Container = styled.div`
  display: flex;
  height: 100vh;
  width: 100vw;
`;

const GridSection = styled.div`
  flex: 2;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: auto;
`;

const SidePanel = styled.div`
  flex: 1;
  padding: 10px;
  border-left: 1px solid #ccc;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export default function Simulator() {
  // Generate all structures using the imported function
  const structures = generateAllStructures();

  return (
    <Container>
      <GridSection>
        <Grid structures={structures} />
      </GridSection>
      <SidePanel>
        <Structures structures={structures} />
        <Logger />
      </SidePanel>
    </Container>
  );
}
