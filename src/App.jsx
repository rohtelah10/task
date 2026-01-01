import styled from "styled-components";
import SearchBar from "./components/SearchBar";
import { useState } from "react";

export default function App() {

  const [choice, setChoice] = useState("Heads");
  return (
    <MainPage>
      <SearchBar/>
      {/* <GridPage></GridPage> */}
    </MainPage>
  )
}

const MainPage = styled.div`
  padding: 16px;
  min-height: 100vh;
  background-color: #153d61;
  border: 2px solid #f00;
`;
