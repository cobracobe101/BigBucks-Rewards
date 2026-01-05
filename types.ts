
export interface User {
  id: string;
  name: string;
  email: string;
  balance: number;
  totalEarned: number;
  rank: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  reward: number;
  provider: 'BitLabs' | 'Internal' | 'AdGem' | 'AdGate';
  category: 'Survey' | 'Game' | 'App' | 'Signup';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  imageUrl: string;
}

export interface Reward {
  id: string;
  name: string;
  cost: number;
  type: 'PayPal' | 'Amazon' | 'Google Play' | 'Steam';
  image: string;
}

export interface Transaction {
  id: string;
  type: 'Earning' | 'Redemption';
  amount: number;
  description: string;
  date: string;
  status: 'Pending' | 'Completed' | 'Failed';
}

export interface BitLabsConfig {
  apiKey: string;
  uid: string;
  tags?: string[];
}
