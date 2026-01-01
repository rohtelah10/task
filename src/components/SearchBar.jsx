import { useState } from "react";
import styled from "styled-components";

export default function App() {
  const [value, setValue] = useState("Head");
  const [columns, setColumns] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setColumns((prev) => {
      if (prev.length === 0) return [[value]];
      const lastCol = prev[prev.length - 1];
      const lastVal = lastCol[lastCol.length - 1];
      if (lastVal === value) {
        return [...prev.slice(0, -1), [...lastCol, value]];
      }
      return [...prev, [value]];
    });
  };

  return (
    <Wrapper>
      <Form onSubmit={handleSubmit}>
        <Select value={value} onChange={(e) => setValue(e.target.value)}>
          <option value="Head">Head</option>
          <option value="Tail">Tail</option>
        </Select>
        <Button type="submit">Submit</Button>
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
    </Wrapper>
  );
}

const Wrapper = styled.div`
  padding: 40px;
`;

const Form = styled.form`
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 40px;
`;

const Select = styled.select`
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid #ccc;
  outline: none;
`;

const Button = styled.button`
  padding: 10px 18px;
  border-radius: 8px;
  border: none;
  background: #0d6efd;
  color: white;
  cursor: pointer;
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
`;
