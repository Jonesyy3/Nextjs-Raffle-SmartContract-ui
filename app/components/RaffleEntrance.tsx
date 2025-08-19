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
  const [pending, setPending] = useState<boolean>(false);

  const { notifyTx } = useNotifications();
  useEffect(() => {
    if (chainId in contractAddress) {
      const addressForChain = contractAddress[chainId]?.[0] as Address;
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
    setPending(true);
    try {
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
    } catch (e) {}

    setPending(false);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">
        Entrance fee is {formatEther(entraceFee)} ETH
      </h1>
      {address ? (
        !pending ? (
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
          <button
            disabled
            type="button"
            className="block mx-auto text-white bg-gradient-to-br from-green-400 to-blue-600 
           hover:bg-gradient-to-bl focus:ring-4 focus:outline-none 
           focus:ring-green-200 dark:focus:ring-green-800 
           font-medium rounded-lg text-xl px-5 py-2.5 text-center mb-2 mt-4"
          >
            <svg
              aria-hidden="true"
              role="status"
              className="inline w-4 h-4 me-3 text-white animate-spin"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="#E5E7EB"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentColor"
              />
            </svg>
            Loading...
          </button>
        )
      ) : (
        <h1 className="text-3xl font-bold">
          No contract found for this network
        </h1>
      )}
    </div>
  );
}
