import "./globals.css";

export const metadata = {
  title: "Smart Ticket Triage",
  description: "Cloud + AI support ticket triage assistant",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
