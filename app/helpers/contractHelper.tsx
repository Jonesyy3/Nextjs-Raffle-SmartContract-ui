"use client";
import { config } from "@/wagmi.config";
import abi from "../constants/abi.json";
import { Address } from "viem";
import { getBalance, readContract } from "wagmi/actions";

export enum RaffleState {
  OPEN,
  CALCULATING,
}

export async function readRaffleContract(
  address: Address,
  func: string,
  args: unknown[] = []
) {
  return await readContract(config, {
    address: address,
    abi: abi,
    functionName: func,
    args: args,
  });
}

export async function fetchBalance(address: Address): Promise<bigint> {
  return (await getBalance(config, { address: address })).value;
}

export async function fetchNumberPlayers(address: Address): Promise<number> {
  return (await readRaffleContract(address, "getNumberOfPlayers")) as number;
}

export async function fetchLastWinner(address: Address): Promise<string> {
  return (await readRaffleContract(address, "getRecentWinner")) as string;
}

export async function fetchRaffleStatus(address: Address): Promise<string> {
  return RaffleState[
    (await readRaffleContract(address, "getRaffleState")) as RaffleState
  ];
}
