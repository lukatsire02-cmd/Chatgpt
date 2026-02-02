import "./globals.css";

export const metadata = {
  title: "SmartCoach AI",
  description: "Your AI Basketball Shooting Coach"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-deep-black text-white">
        {children}
      </body>
    </html>
  );
}
