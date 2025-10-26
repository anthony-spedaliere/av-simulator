import styled from "styled-components";
import Simulator from "./pages/Simulator";

const AppContainer = styled.div`
  width: 100vw;
  height: 100vh;
  background-color: #2c3e50;
`;

function App() {
  return (
    <AppContainer>
      <Simulator />
    </AppContainer>
  );
}

export default App;
