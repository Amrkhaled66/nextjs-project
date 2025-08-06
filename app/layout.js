import Logo from "./_components/Logo";
import Navigation from "./_components/Navigation";
import "./globals.css";
import Header from "./_components/Header";
import { Josefin_Sans } from "next/font/google";

const Josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--Josefin-font",
});

export const metadata = {
  title: {
    default: "The Wild Oasis",
    template: "%s | The Wild Oasis",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`text-white antialiased flex flex-col bg-primary-900 ${Josefin.className}`}
      >
        <Header />
        <div className="flex-1">
          <main className="mx-auto max-w-7xl">{children}</main>
        </div>
        <footer>Copyright by The Wild Oasis</footer>
      </body>
    </html>
  );
}
