import Link from "next/link";
import CounterDemo from "./CounterDemo";

export const dynamic = "force-dynamic"; 

async function getServerTime() {
  return new Date().toISOString();
}

export default async function About() {
  const time = await getServerTime(); 

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>About Page (Dynamic)</h1>
      <p style={styles.text}>Server time: {time}</p>

      {/* Client component for hooks */}
      <CounterDemo />

      <Link href="/" style={styles.link}>
        ← Back to Home
      </Link>
    </main>
  );
}

const styles = {
  container: { padding: "2rem", textAlign: "center" },
  title: { fontSize: "2rem", marginBottom: "1rem" },
  text: { marginBottom: "2rem" },
  link: {
    marginTop: "2rem",
    display: "inline-block",
    padding: "0.5rem 1rem",
    background: "#555",
    color: "white",
    borderRadius: "8px",
    textDecoration: "none",
  },
};
