export const metadata = {
  title: "Face Search API Docs Portal",
  description: "Quick-start docs, plus live widgets to see what the service does.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
