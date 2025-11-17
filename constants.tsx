import React from 'react';
// FIX: Added 'User' to the import from './types'.
import { Booster, BoosterId, StarPack, VipPlan, User } from './types';

// Icons using JSX for better integration
export const ICONS = {
  home: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
  mine: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.636 5.636a9 9 0 0112.728 0m-12.728 0l12.728 12.728" /></svg>,
  boost: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  store: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  friends: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  wallet: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
  propx: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1h4v1m-4 0H8v-1h4v1zm0 14v-1" /></svg>,
  star: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>,
  energy: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" /></svg>,
  gift: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>,
  vip: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l1.09 2.18L15 6l-2.18 1.09L12 9.27 10.91 8.18 9 7l1.09-2.18L11.18 4zM12 15l-1.09 2.18L9 18l2.18 1.09L12 21.27l1.09-2.18L15 19l-2.18-1.09z" /></svg>,
};

export const BOOSTERS: Booster[] = [
  { id: BoosterId.DoubleMining, name: '<span>?</span> Double Mining', description: 'Mines 2x points per tap for 1 hour.', cost: 50, icon: <span>?</span> },
  { id: BoosterId.QuadMining, name: '<span>??</span> Quad Mining', description: 'Mines 4x points per tap for 30 mins.', cost: 100, icon: <span>??</span> },
  { id: BoosterId.EnergyRefill, name: '<span>??</span> Energy Refill', description: 'Instantly refills your energy to max.', cost: 10, icon: <span>??</span> },
  { id: BoosterId.MegaBox, name: '<span>??</span> Mega Box', description: 'A chance to win up to 1000 Stars!', cost: 150, icon: <span>??</span> },
  { id: BoosterId.SkipCooldown, name: '<span>?</span> Skip Cooldown', description: 'Skip the 24h daily reward cooldown.', cost: 25, icon: <span>?</span> },
];

export const STAR_PACKS: StarPack[] = [
    { id: 'pack1', stars: 100, price: 99, currency: 'INR', currencySymbol: '?', bestValue: false },
    { id: 'pack2', stars: 600, price: 399, currency: 'INR', currencySymbol: '?', bestValue: true },
    { id: 'pack3', stars: 1500, price: 799, currency: 'INR', currencySymbol: '?', bestValue: false },
    { id: 'pack4', stars: 3500, price: 1499, currency: 'INR', currencySymbol: '?', bestValue: false },
];

export const VIP_PLANS: VipPlan[] = [
    { id: 'vip_monthly', name: 'VIP Monthly', price: 199, currency: 'INR', currencySymbol: '?' },
    { id: 'vip_lifetime', name: 'VIP Lifetime', price: 999, currency: 'INR', currencySymbol: '?' },
];

export const DAILY_REWARD_STARS = 10;
export const DAILY_REWARD_ENERGY = 500;
export const DAILY_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

export const REFERRAL_REWARD_STARS = 10;
export const REFERRAL_REWARD_ENERGY = 100;

export const ENERGY_REGEN_RATE = 1; // energy points per second
export const ENERGY_REGEN_INTERVAL = 1000; // 1 second

export const AD_REWARD_PROPX = 100;

export const INITIAL_USER_STATE: Omit<User, 'userId'> = {
  propxBalance: 0,
  stars: 100,
  energy: 1000,
  maxEnergy: 1000,
  miningRate: 1,
  points: 0,
  referrals: 0,
  isVip: false,
  walletAddress: null,
  pendingWithdrawal: 0,
  lastDailyClaim: null,
  activeBoosters: {},
};
