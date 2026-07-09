export const formatWon = (value: number) => `${value.toLocaleString("ko-KR")}원`;

export const calculateDay = (moveInDate: string) => {
  const start = new Date(`${moveInDate}T00:00:00`);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const elapsed = Math.floor((now.getTime() - start.getTime()) / 86400000) + 1;
  return Math.max(1, Math.min(30, elapsed));
};

export const dateDaysAgo = (days: number) => {
  const value = new Date();
  value.setDate(value.getDate() - days);
  return value.toISOString().slice(0, 10);
};
