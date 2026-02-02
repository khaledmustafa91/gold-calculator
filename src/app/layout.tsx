import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Egyptian Gold & Silver Calculator | حاسبة الذهب والفضة",
  description: "Calculate the value of gold and silver in Egyptian Pounds (EGP). Supports multiple purities and real-time prices.",
  keywords: ["gold calculator", "silver calculator", "Egyptian pounds", "EGP", "حاسبة الذهب", "حاسبة الفضة"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-gradient-to-br from-amber-50 via-white to-slate-100">
        {children}
      </body>
    </html>
  );
}
