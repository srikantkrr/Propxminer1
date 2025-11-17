import type { ReactNode } from 'react';

export type Screen = 'home' | 'mining' | 'boosters' | 'store' | 'vip' | 'daily' | 'referral' | 'wallet' | 'admin';

export enum BoosterId {
  DoubleMining = 'double_mining',
  QuadMining = 'quad_mining',
  EnergyRefill = 'energy_refill',
  MegaBox = 'mega_box',
  SkipCooldown = 'skip_cooldown'
}

export interface Booster {
  id: BoosterId;
  name: string;
  description: string;
  cost: number;
  // FIX: Changed JSX.Element to ReactNode to resolve namespace error.
  icon: ReactNode;
}

export interface User {
  userId: string;
  propxBalance: number;
  stars: number;
  energy: number;
  maxEnergy: number;
  miningRate: number; // points per tap
  points: number;
  referrals: number;
  isVip: boolean;
  walletAddress: string | null;
  pendingWithdrawal: number;
  lastDailyClaim: number | null; // timestamp
  activeBoosters: Partial<Record<BoosterId, { expires: number }>>;
}

export interface StarPack {
  id: string;
  stars: number;
  price: number;
  currency: string;
  currencySymbol: string;
  bestValue: boolean;
}

export interface VipPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  currencySymbol: string;
}

export interface AdminData {
    users: User[];
    totalPropxMined: number;
    dailyPool: number;
    halvingSchedule: { days: number, pool: number }[];
    presalePrice: number;
}
