
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Organization, SubscriptionTier, User, Role } from '../types';

interface OrganizationContextType {
  organization: Organization | null;
  user: User | null;
  updateTier: (tier: SubscriptionTier) => void;
  addCredits: (amount: number) => void;
  useCredits: (amount: number) => boolean;
  setContext: (user: User, org: Organization) => void;
}

const OrganizationContext = createContext<OrganizationContextType | undefined>(undefined);

export const OrganizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const setContext = (newUser: User, newOrg: Organization) => {
    setUser(newUser);
    setOrganization(newOrg);
  };

  const updateTier = (tier: SubscriptionTier) => {
    if (organization) {
      setOrganization({ ...organization, tier });
    }
  };

  const addCredits = (amount: number) => {
    if (organization) {
      setOrganization({ ...organization, credits: organization.credits + amount });
    }
  };

  const useCredits = (amount: number): boolean => {
    if (organization && organization.credits >= amount) {
      setOrganization({ ...organization, credits: organization.credits - amount });
      return true;
    }
    return false;
  };

  return (
    <OrganizationContext.Provider value={{ organization, user, updateTier, addCredits, useCredits, setContext }}>
      {children}
    </OrganizationContext.Provider>
  );
};

export const useOrg = () => {
  const context = useContext(OrganizationContext);
  if (!context) {
    throw new Error('useOrg must be used within an OrganizationProvider');
  }
  return context;
};
