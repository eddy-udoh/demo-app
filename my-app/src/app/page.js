"use client";

import Link from "next/link";
import { useContext } from "react";
import { CounterContext } from "./state/CounterContext";

export default function Home() {
  const { sharedCount } = useContext(CounterContext);

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Home Page (Static)</h1>
      <p style={styles.text}>Shared Count (from context): {sharedCount}</p>
      <Link href="/about" style={styles.link}>
        Go to About Page →
      </Link>
    </main>
  );
}

const styles = {
  container: { padding: "2rem", textAlign: "center" },
  title: { fontSize: "2rem", marginBottom: "1rem" },
  text: { marginBottom: "2rem" },
  link: {
    display: "inline-block",
    padding: "0.5rem 1rem",
    background: "#0070f3",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
  },
};
