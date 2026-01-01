import { useState } from "react";
import styled from "styled-components";

export default function App() {
  const [value, setValue] = useState("Head");
  const [columns, setColumns] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    setColumns((prev) => {
      if (prev.length === 0) return [[value]];

      const lastColumn = prev[prev.length - 1];
      const lastValue = lastColumn[lastColumn.length - 1];

      if (lastValue === value) {
        return [
          ...prev.slice(0, -1),
          [...lastColumn, value],
        ];
      }
      return [...prev, [value]];
    });
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <select value={value} onChange={(e) => setValue(e.target.value)}>
          <option>Head</option>
          <option>Tail</option>
        </select>
        <button type="submit">Submit</button>
      </Form>

      <Board>
        {columns.map((col, i) => (
          <Column key={i}>
            {col.map((item, j) => (
              <Item key={j}>{item}</Item>
            ))}
          </Column>
        ))}
      </Board>
    </Container>
  );
}

const Container = styled.div`
  padding: 40px;
`;

const Form = styled.form`
  display: flex;
  gap: 12px;
  margin-bottom: 40px;
`;

const Board = styled.div`
  display: flex;
  gap: 40px; 
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Item = styled.div`
  color: red;
  font-size: 14px;
`;
