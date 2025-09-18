'use client';

import { useState } from 'react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { ActionButton } from './ActionButton';

interface WalletConnectProps {
  onConnect: (address: string) => void;
}

export function WalletConnect({ onConnect }: WalletConnectProps) {
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      // The ConnectWallet component handles the connection
      // We'll let the parent component know when connected
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      setIsConnecting(false);
    }
  };

  return (
    <div className="text-center space-y-6">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-primary">
          Welcome to Jarvis
        </h1>
        <p className="text-lg text-secondary">
          Visualize & Automate Your Savings Goals
        </p>
        <p className="text-base text-secondary">
          Connect your wallet to start building your virtual savings jars and track your progress towards financial freedom.
        </p>
      </div>

      <div className="space-y-4">
        <ConnectWallet>
          <Wallet>
            <ActionButton
              onClick={handleConnect}
              disabled={isConnecting}
              loading={isConnecting}
            >
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </ActionButton>
          </Wallet>
        </ConnectWallet>

        <div className="text-sm text-secondary space-y-2">
          <p>🔒 Secure connection to Base network</p>
          <p>💰 Track your savings goals visually</p>
          <p>🎯 Set automated deposit rules</p>
          <p>🏆 Earn achievements and streaks</p>
        </div>
      </div>
    </div>
  );
}

