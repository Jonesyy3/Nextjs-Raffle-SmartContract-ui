"use client";

import { useChainId } from "wagmi";
import RaffleEntrace, { chainIdType } from "./RaffleEntrance";
import contractAddress from "../constants/contractAddress.json";
import { Address, formatEther } from "viem";
import { useEffect, useState } from "react";
import {
  fetchBalance,
  fetchLastWinner,
  fetchNumberPlayers,
  fetchRaffleStatus,
  RaffleState,
} from "../helpers/contractHelper";

const RaffleDisplay = () => {
  const chainId: chainIdType = useChainId().toString() as chainIdType;
  const [balance, setBalance] = useState<bigint>(0n);
  const [numPlayers, setNumPlayers] = useState<number>(0);
  const [lastWinner, setLastWinner] = useState<string>("");
  const [status, setStatus] = useState<string>(RaffleState[0]);

  async function updateUI(address: Address) {
    const [bal, players, winner, isOpen] = await Promise.all([
      fetchBalance(address),
      fetchNumberPlayers(address),
      fetchLastWinner(address),
      fetchRaffleStatus(address),
    ]);
    setBalance(bal);
    setNumPlayers(players);
    setLastWinner(winner);
    setStatus(isOpen);
  }

  useEffect(() => {
    if (chainId in contractAddress) {
      const address = contractAddress[chainId][0] as Address;
      updateUI(address);
    }
  }, [chainId]);

  return (
    <div>
      <h1 className="text-3xl font-bold underline mb-5">
        Raffle balance: {formatEther(balance)} ETH
      </h1>
      <h2 className="text-l font-bold">
        Raffle number of players: {numPlayers}.
      </h2>
      <h2 className="text-l font-bold">Last winner was: {lastWinner}</h2>
      <h2 className="text-l font-bold inline-block">Raffle is {status}</h2>
      <RaffleEntrace updateDisplay={updateUI} />
    </div>
  );
};

export default RaffleDisplay;
