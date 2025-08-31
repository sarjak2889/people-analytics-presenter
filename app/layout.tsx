import "./globals.css";
export const metadata = { title: "People Analytics Presenter", description: "Interview-ready demo" };
export default function RootLayout({children}:{children: React.ReactNode}){
  return (
    <html lang="en">
      <body>
        <main className="max-w-6xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}