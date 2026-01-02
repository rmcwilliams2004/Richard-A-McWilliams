
import React from 'react';
import { useOrg } from '../../contexts/OrganizationContext';
import { SubscriptionTier } from '../../types';

export const Billing: React.FC = () => {
  const { organization, updateTier, addCredits } = useOrg();

  if (!organization) return null;

  const tiers = [
    {
      id: SubscriptionTier.Maker,
      name: 'Maker',
      price: '$0',
      features: ['Public Projects', 'Standard AI Reasoning', 'Ad-Supported'],
      color: 'gray'
    },
    {
      id: SubscriptionTier.Inventor,
      name: 'Inventor',
      price: '$49/mo',
      features: ['Private Projects', 'Advanced Reasoning', 'No Ads', '500 Monthly Credits'],
      color: 'cyan'
    },
    {
      id: SubscriptionTier.Enterprise,
      name: 'Enterprise',
      price: 'Custom',
      features: ['SynapseGuard IP Protection', 'SSO Integration', 'Team Workspaces', 'Unlimited Credits'],
      color: 'purple'
    }
  ];

  const creditPackages = [
    { amount: 100, price: '$10' },
    { amount: 500, price: '$40' },
    { amount: 2000, price: '$150' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h3 className="text-xl font-bold text-white mb-4">Subscription Tiers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map(tier => (
            <div 
              key={tier.id} 
              className={`p-6 rounded-xl border-2 transition-all ${
                organization.tier === tier.id 
                ? 'border-brand-cyan bg-cyan-900/20' 
                : 'border-gray-700 bg-gray-800 hover:border-gray-600'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-lg font-bold text-white">{tier.name}</h4>
                {organization.tier === tier.id && <span className="bg-brand-cyan text-xs font-bold px-2 py-1 rounded text-white uppercase">Current</span>}
              </div>
              <p className="text-2xl font-black text-brand-light mb-6">{tier.price}</p>
              <ul className="space-y-2 mb-8">
                {tier.features.map(f => (
                  <li key={f} className="text-xs text-gray-400 flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              {organization.tier !== tier.id && (
                <button 
                  onClick={() => updateTier(tier.id)}
                  className="w-full py-2 bg-gray-700 hover:bg-gray-600 text-white font-bold rounded transition"
                >
                  Switch to {tier.name}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Purchase Forge Credits</h3>
        <p className="text-sm text-gray-400 mb-6">Credits are consumed by heavy AI tasks like video generation and high-resolution blueprinting.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {creditPackages.map(pkg => (
            <button 
              key={pkg.amount}
              onClick={() => {
                addCredits(pkg.amount);
                alert(`Successfully purchased ${pkg.amount} Forge Credits!`);
              }}
              className="p-4 border border-gray-600 rounded-lg hover:bg-gray-700 transition group flex flex-col items-center"
            >
              <span className="text-brand-cyan font-bold text-xl">{pkg.amount} Credits</span>
              <span className="text-gray-400 group-hover:text-white transition">{pkg.price}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
