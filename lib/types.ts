export interface Place {
  id: string;
  name: string;
  category: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  averagePrice?: number;
  priceLevel: 1 | 2 | 3;
  rating: number;
  reviewCount: number;
  distance: number;
  walkingMinutes: number;
  openingHours?: string;
  isOpen?: boolean;
  soloFriendly?: boolean;
  studentFriendly?: boolean;
  foreignerFriendly?: boolean;
  imageUrl?: string;
  tags: string[];
  emoji: string;
}

export interface Mission {
  id: string;
  day: number;
  title: string;
  description: string;
  icon: string;
  action: string;
  href: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: "식비" | "교통" | "생활" | "카페" | "기타";
  date: string;
  type: "expense" | "income";
}

export interface UserProfile {
  name: string;
  moveInDate: string;
  persona: string;
  needs: string[];
  budget: number;
  onboarded: boolean;
}

export interface AppState {
  user: UserProfile;
  completedMissions: string[];
  favoritePlaceIds: string[];
  viewedPlaceIds: string[];
  transactions: Transaction[];
}
