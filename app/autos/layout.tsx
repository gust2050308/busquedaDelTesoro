import { AutosProvider } from "./context/AutosContext";

export default function AutosLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AutosProvider>{children}</AutosProvider>;
}
