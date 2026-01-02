
import React, { useState } from 'react';
import { useOrg } from '../../contexts/OrganizationContext';
import { Billing } from './Billing';

export const SettingsPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'billing' | 'team'>('profile');
  const { user, organization } = useOrg();

  if (!user || !organization) return null;

  return (
    <div className="max-w-5xl mx-auto p-8 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </button>
          <h2 className="text-3xl font-black text-white">Account Settings</h2>
        </div>
      </div>

      <div className="flex gap-8">
        <nav className="w-64 flex flex-col gap-1">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-3 rounded-lg text-left transition ${activeTab === 'profile' ? 'bg-brand-cyan text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            User Profile
          </button>
          <button 
            onClick={() => setActiveTab('billing')}
            className={`px-4 py-3 rounded-lg text-left transition ${activeTab === 'billing' ? 'bg-brand-cyan text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            Billing & Subscriptions
          </button>
          <button 
            onClick={() => setActiveTab('team')}
            className={`px-4 py-3 rounded-lg text-left transition ${activeTab === 'team' ? 'bg-brand-cyan text-white' : 'text-gray-400 hover:bg-gray-800'}`}
          >
            Organization / Team
          </button>
        </nav>

        <div className="flex-1 bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white">Profile Information</h3>
              <div className="flex items-center gap-6 p-6 bg-gray-800 rounded-xl">
                <img src={user.picture} alt={user.name} className="w-20 h-20 rounded-full border-4 border-gray-700" />
                <div>
                  <p className="text-sm text-gray-400 font-mono">USER_ID: {user.id}</p>
                  <p className="text-2xl font-bold text-white">{user.name}</p>
                  <p className="text-gray-400">{user.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-800 rounded-lg">
                  <label className="block text-xs text-gray-500 uppercase font-bold mb-1">Full Name</label>
                  <input readOnly value={user.name} className="w-full bg-transparent text-white outline-none" />
                </div>
                <div className="p-4 bg-gray-800 rounded-lg">
                  <label className="block text-xs text-gray-500 uppercase font-bold mb-1">Email Address</label>
                  <input readOnly value={user.email} className="w-full bg-transparent text-white outline-none" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && <Billing />}

          {activeTab === 'team' && (
            <div className="space-y-6">
               <h3 className="text-xl font-bold text-white">Organization Details</h3>
               <div className="p-6 bg-gray-800 rounded-xl border border-gray-700">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <p className="text-sm text-gray-500 uppercase font-bold">Workspace Name</p>
                      <p className="text-2xl font-bold text-white">{organization.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500 uppercase font-bold">Plan</p>
                      <p className="text-brand-cyan font-bold">{organization.tier}</p>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-gray-700">
                    <p className="text-sm text-gray-400 mb-4">SSO Authentication: <span className={organization.ssoEnabled ? 'text-green-500' : 'text-yellow-500'}>{organization.ssoEnabled ? 'ENABLED' : 'DISABLED'}</span></p>
                    {organization.tier === 'Enterprise' ? (
                       <button className="text-sm text-brand-cyan hover:underline">Manage SSO SAML/OIDC Settings</button>
                    ) : (
                      <p className="text-xs text-gray-500 italic">Upgrade to Enterprise to unlock SAML SSO for your organization.</p>
                    )}
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
