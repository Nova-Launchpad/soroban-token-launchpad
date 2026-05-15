import "./globals.css";

export const metadata = { title: "Nova Launch | Fair Presales", description: "Anti-bot Token Launchpad on Soroban" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen p-8 max-w-6xl mx-auto font-sans">{children}</body>
    </html>
  );
}