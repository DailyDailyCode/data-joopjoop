import { FarewellGuardianType, Mission, Place, Transaction } from "./types";

export const guardianOptions: { value: FarewellGuardianType; label: string; emoji: string }[] = [
  { value: "mother", label: "엄마 토끼", emoji: "🐰" },
  { value: "father", label: "아빠 토끼", emoji: "🐇" },
  { value: "parents", label: "엄마·아빠 토끼", emoji: "🐰🐇" },
  { value: "family", label: "가족 토끼", emoji: "🐇🏡" },
  { value: "guardian", label: "나의 보호자", emoji: "🤍" },
  { value: "lovedOne", label: "소중한 사람", emoji: "🌙" },
  { value: "none", label: "보름이 혼자 시작할게요", emoji: "🎒" },
];

export const getGuardianCopy = (type: FarewellGuardianType) => {
  if (type === "mother") return { subject: "엄마", audience: "엄마에게", share: "엄마에게 자랑하기" };
  if (type === "father") return { subject: "아빠", audience: "아빠에게", share: "아빠에게 자랑하기" };
  if (type === "parents") return { subject: "엄마 아빠", audience: "엄마 아빠에게", share: "부모님께 자랑하기" };
  if (type === "family") return { subject: "가족", audience: "가족에게", share: "가족에게 자랑하기" };
  if (type === "guardian") return { subject: "보호자", audience: "보호자에게", share: "보호자에게 자랑하기" };
  if (type === "lovedOne") return { subject: "소중한 사람", audience: "소중한 사람에게", share: "소중한 사람에게 자랑하기" };
  return { subject: "나", audience: "소중한 사람에게", share: "나의 첫 달 공유하기" };
};

export const getJourneyStats = (
  places: Place[],
  viewedPlaceIds: string[],
  favoritePlaceIds: string[],
  completedMissions: string[],
  transactions: Transaction[],
) => {
  const favoritePlaces = places.filter((place) => favoritePlaceIds.includes(place.id));
  const viewedPlaces = places.filter((place) => viewedPlaceIds.includes(place.id));
  return {
    discovered: viewedPlaceIds.length,
    favorites: favoritePlaceIds.length,
    missions: completedMissions.length,
    hasSavedPharmacy: favoritePlaces.some((place) => place.category === "약국"),
    hasSavedMart: favoritePlaces.some((place) => place.category === "마트"),
    hasTrackedBudget: transactions.length > 0 || completedMissions.includes("m5"),
    restaurantCount: viewedPlaces.filter((place) => ["한식", "분식", "일식"].includes(place.category)).length,
  };
};

export const getMilestoneDay = (day: number) => {
  if (day >= 30) return 30;
  if (day >= 21) return 21;
  if (day >= 14) return 14;
  return 7;
};

export const getCurrentMission = (missions: Mission[], day: number, completed: string[]) =>
  [...missions].reverse().find((mission) => mission.day <= day && !completed.includes(mission.id))
  ?? missions.find((mission) => mission.day >= day)
  ?? missions[missions.length - 1];
