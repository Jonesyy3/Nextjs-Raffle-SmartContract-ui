import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Header() {
  return (
    <header className="w-full p-4 flex justify-end items-center relative z-10 bg-white dark:bg-gray-900 shadow-md">
      <ConnectButton />
    </header>
  );
}
