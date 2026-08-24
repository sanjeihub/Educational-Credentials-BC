import { useWallet } from "../hooks/useWallet";

export default function WalletButton({ onConnected }) {
  const { account, chainId, isOwner, isIssuer, loading, error, connect } =
    useWallet();

  const shortAddress = account
    ? `${account.slice(0, 6)}...${account.slice(-4)}`
    : null;

  return (
    <div className="flex flex-col items-end gap-2">
      {account ? (
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-sm font-mono text-gray-700">
              {shortAddress}
            </span>
            <span className="text-xs text-gray-400">
              Chain {chainId} ·{" "}
              {isOwner ? "👑 Owner" : isIssuer ? "🏫 Issuer" : "👤 User"}
            </span>
          </div>
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
        </div>
      ) : (
        <button onClick={connect} disabled={loading} className="btn-primary">
          {loading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Connecting…
            </span>
          ) : (
            "🦊 Connect MetaMask"
          )}
        </button>
      )}
      {error && (
        <p className="text-xs text-red-600 max-w-xs text-right">{error}</p>
      )}
    </div>
  );
}
