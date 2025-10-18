import "./globals.css";

export const metadata = {
  title: "Praktikum 4 - Articles",
  description: "Dynamic Flowbite component page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
