'use client';

import { useState, useEffect } from 'react';
import { SavingsDashboard } from '@/components/SavingsDashboard';
import { WalletConnect } from '@/components/WalletConnect';
import { OnchainKitProvider } from '@coinbase/onchainkit';
import { base } from 'viem/chains';

export default function Home() {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [userAddress, setUserAddress] = useState<string>('');

  return (
    <OnchainKitProvider
      apiKey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY}
      chain={base}
    >
      <main className="container mx-auto px-4 py-8 max-w-md">
        {!isWalletConnected ? (
          <WalletConnect
            onConnect={(address) => {
              setIsWalletConnected(true);
              setUserAddress(address);
            }}
          />
        ) : (
          <SavingsDashboard userAddress={userAddress} />
        )}
      </main>
    </OnchainKitProvider>
  );
}

