"use client";
import "@rainbow-me/rainbowkit/styles.css";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { hardhat, localhost, mainnet, sepolia } from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "nextjs-raffle",
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID,
  chains: [mainnet, sepolia, hardhat],
  ssr: true,
});
