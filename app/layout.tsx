import { ReactNode } from "react";
import { Metadata } from "next";
import logo from "./[locale]/assets/logo.ico";

type Props = {
  children: ReactNode;
};

export const metadata: Metadata = {
  title: "Expense Tracker",
  description:
    "Expense tracker is a tool designed to help track financial transactions",
  authors: [
    {
      name: "Abdelouahab",
    },
    { name: "Boumaraf" },
  ],
  icons: [{ rel: "icon", url: logo.src }],
};
export default function RootLayout({ children }: Props) {
  return children;
}
