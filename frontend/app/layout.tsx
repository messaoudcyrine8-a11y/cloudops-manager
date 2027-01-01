import "./globals.css";

export const metadata = {
  title: "CloudOps Manager | Infrastructure Control Center",
  description: "Plateforme de gestion, de supervision et d'observabilité de votre infrastructure cloud.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
