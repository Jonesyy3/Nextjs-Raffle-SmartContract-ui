"use client";
import {
  simulateContract,
  writeContract,
  readContract,
  waitForTransactionReceipt,
} from "@wagmi/core";
import { useChainId } from "wagmi";
import { config } from "../../wagmi.config";
import { Address, parseEther, formatEther } from "viem";
import contractAddress from "../constants/contractAddress.json";
import abi from "../constants/abi.json";
import { useEffect, useState } from "react";
import { useNotifications } from "../providers/notificationProvider";

export type chainIdType = keyof typeof contractAddress;

interface RaffleEntranceProps {
  updateDisplay: (address: Address) => Promise<void>;
}
export default function RaffleEntrace({ updateDisplay }: RaffleEntranceProps) {
  const chainId: chainIdType = useChainId().toString() as chainIdType;
  const [entraceFee, setEntranceFee] = useState(0n);
  const [address, setAddress] = useState<Address>("0x");

  console.log("Using chainId", chainId);
  console.log("Contract address from JSON", contractAddress[chainId]?.[0]);
  const { notifyTx } = useNotifications();
  useEffect(() => {
    console.log(chainId);
    if (chainId in contractAddress) {
      const addressForChain = contractAddress[chainId]?.[0] as Address;
      console.log(addressForChain);
      async function updateUI() {
        const getEntraceFee: bigint = (await readContract(config, {
          abi: abi,
          address: addressForChain,
          functionName: "getEntranceFee",
        })) as bigint;
        setEntranceFee(getEntraceFee);
        setAddress(addressForChain);
      }
      updateUI();
    }
  }, [chainId]);

  async function enterRaffle() {
    const txHash = writeContract(config, {
      abi: abi,
      address: contractAddress[chainId][0] as Address,
      functionName: "enterRaffle",
      value: entraceFee,
    });
    notifyTx(txHash),
      {
        loading: "Entering Raffle...",
        success: "Successfully entered!",
        error: "Failed to enter the raffle.",
      };

    await waitForTransactionReceipt(config, { hash: await txHash });
    await updateDisplay(address);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">
        Entrance fee is {formatEther(entraceFee)} ETH
      </h1>
      {address ? (
        <button
          type="button"
          onClick={enterRaffle}
          className="block mx-auto text-white bg-gradient-to-br from-green-400 to-blue-600 
           hover:bg-gradient-to-bl focus:ring-4 focus:outline-none 
           focus:ring-green-200 dark:focus:ring-green-800 
           font-medium rounded-lg text-2xl px-5 py-2.5 text-center mb-2 mt-4"
        >
          Enter Raffle
        </button>
      ) : (
        <h1 className="text-3xl font-bold">
          No contract found for this network
        </h1>
      )}
    </div>
  );
}
