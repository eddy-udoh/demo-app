import "./globals.css";
import { CounterProvider } from "./state/CounterContext";

export const metadata = {
  title: "Demo App",
  description: "Next.js demo with App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CounterProvider>
          {children}
        </CounterProvider>
      </body>
    </html>
  );
}
