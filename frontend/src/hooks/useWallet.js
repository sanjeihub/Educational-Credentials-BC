import { useState, useEffect, useCallback } from "react";
import { BrowserProvider, Contract } from "ethers";
import { CREDENTIAL_NFT_ABI, CONTRACT_ADDRESSES } from "../config";

const TARGET_CHAIN_ID = 11155111; // Sepolia

export function useWallet() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [isIssuer, setIsIssuer] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const connect = useCallback(async () => {
    if (!window.ethereum) {
      setError("MetaMask is not installed. Please install MetaMask to continue.");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const browserProvider = new BrowserProvider(window.ethereum);
      const accounts = await browserProvider.send("eth_requestAccounts", []);
      const signerInstance = await browserProvider.getSigner();
      const network = await browserProvider.getNetwork();
      const currentChainId = Number(network.chainId);

      setProvider(browserProvider);
      setSigner(signerInstance);
      setAccount(accounts[0]);
      setChainId(currentChainId);

      // Determine contract address for current network
      const networkKey =
        currentChainId === 31337 ? "hardhat" :
        currentChainId === 11155111 ? "sepolia" :
        currentChainId === 80002 ? "amoy" : null;

      let contractAddress = networkKey ? CONTRACT_ADDRESSES[networkKey] : null;

      // For localhost, try fetching from deployment file
      if (currentChainId === 31337) {
        try {
          const res = await fetch("/deployments/localhost.json");
          if (res.ok) {
            const data = await res.json();
            contractAddress = data.contractAddress;
          }
        } catch {
          // Fall back to config
        }
      }

      if (contractAddress) {
        const contractInstance = new Contract(contractAddress, CREDENTIAL_NFT_ABI, signerInstance);
        setContract(contractInstance);

        // Check roles
        const ownerAddr = await contractInstance.owner();
        const address = accounts[0].toLowerCase();
        setIsOwner(ownerAddr.toLowerCase() === address);

        const issuerApproved = await contractInstance.approvedIssuers(address);
        setIsIssuer(issuerApproved || ownerAddr.toLowerCase() === address);
      } else {
        setError(`No contract deployed on this network (chain ${currentChainId}). Deploy first.`);
      }
    } catch (err) {
      setError(err.message || "Failed to connect wallet");
    } finally {
      setLoading(false);
    }
  }, []);

  // Listen for account / chain changes
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        setAccount(null);
        setSigner(null);
        setContract(null);
      } else {
        setAccount(accounts[0]);
        connect();
      }
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, [connect]);

  return {
    account,
    provider,
    signer,
    contract,
    chainId,
    isOwner,
    isIssuer,
    loading,
    error,
    connect,
  };
}
