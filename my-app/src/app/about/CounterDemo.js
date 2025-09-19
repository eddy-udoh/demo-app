"use client";

import { useState, useReducer, useContext } from "react";
import { CounterContext } from "../state/CounterContext";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return state + 1;
    default:
      return state;
  }
}

export default function CounterDemo() {
  const [localCount, setLocalCount] = useState(0);
  const [reducerCount, dispatch] = useReducer(reducer, 0);
  const { sharedCount, increment } = useContext(CounterContext);

  return (
    <section style={styles.section}>
      <h2 style={styles.subtitle}>useState Example</h2>
      <button style={styles.button} onClick={() => setLocalCount(localCount + 1)}>
        Local Count: {localCount}
      </button>

      <h2 style={styles.subtitle}>useReducer Example</h2>
      <button style={styles.button} onClick={() => dispatch({ type: "increment" })}>
        Reducer Count: {reducerCount}
      </button>

      <h2 style={styles.subtitle}>useContext Example</h2>
      <button style={styles.button} onClick={increment}>
        Shared Count: {sharedCount}
      </button>
    </section>
  );
}

const styles = {
  section: { marginBottom: "2rem" },
  subtitle: { fontSize: "1.25rem", margin: "1rem 0" },
  button: {
    display: "block",
    margin: "0.5rem auto",
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    border: "none",
    borderRadius: "6px",
    background: "#0070f3",
    color: "white",
    cursor: "pointer",
  },
};
