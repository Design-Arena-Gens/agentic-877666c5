export const metadata = {
  title: "30-Second Kid Story: Spider-Man & Pikachu",
  description: "A sweet 30-second story starring Spider-Man and Pikachu.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
