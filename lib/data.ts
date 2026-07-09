import { Mission, Place, Transaction } from "./types";

export const places: Place[] = [
  { id:"campus-meal", name:"캠퍼스 한끼", category:"한식", description:"따뜻한 집밥 메뉴를 빠르고 부담 없이 먹기 좋은 학생 식당이에요.", address:"부산 남구 용소로 인근", latitude:35.1338, longitude:129.1035, averagePrice:6500, priceLevel:1, rating:4.6, reviewCount:128, distance:280, walkingMinutes:4, openingHours:"11:00–20:30", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:false, tags:["가성비","혼밥","빠른식사"], emoji:"🍚" },
  { id:"moon-mart", name:"달빛 마트", category:"마트", description:"채소와 생필품을 소량으로 살 수 있어 첫 자취 장보기에 좋아요.", address:"부산 남구 수영로 인근", latitude:35.1348, longitude:129.1022, averagePrice:12000, priceLevel:1, rating:4.4, reviewCount:84, distance:420, walkingMinutes:6, openingHours:"09:00–23:00", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:true, tags:["소량포장","생필품","늦게까지"], emoji:"🛒" },
  { id:"daeyeon-pharmacy", name:"대연 온누리약국", category:"약국", description:"처방 조제와 기본 상비약 상담이 가능한 가까운 약국이에요.", address:"부산 남구 대연동 샘플 주소", latitude:35.1357, longitude:129.104, averagePrice:8000, priceLevel:1, rating:4.7, reviewCount:52, distance:350, walkingMinutes:5, openingHours:"09:00–21:00", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:true, tags:["상비약","영어응대","가까운"], emoji:"💊" },
  { id:"round-clinic", name:"둥근마음 의원", category:"병원", description:"가벼운 감기나 몸살 증상이 있을 때 참고할 수 있는 내과 샘플이에요.", address:"부산 남구 용호로 인근", latitude:35.1325, longitude:129.1051, priceLevel:2, rating:4.5, reviewCount:66, distance:610, walkingMinutes:9, openingHours:"09:00–18:30", isOpen:false, soloFriendly:true, studentFriendly:true, foreignerFriendly:false, tags:["내과","평일진료","학생추천"], emoji:"🏥" },
  { id:"rabbit-bowl", name:"토끼덮밥", category:"일식", description:"혼자 앉기 편한 바 좌석과 만 원 이하 덮밥이 있는 작은 식당이에요.", address:"부산 남구 용소로 인근", latitude:35.1341, longitude:129.1062, averagePrice:8500, priceLevel:1, rating:4.8, reviewCount:205, distance:480, walkingMinutes:7, openingHours:"11:30–21:00", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:true, tags:["혼밥","바좌석","만원이하"], emoji:"🍛" },
  { id:"mint-laundry", name:"민트 셀프세탁", category:"세탁소", description:"24시간 이용할 수 있는 셀프 세탁방으로 이불 빨래도 가능해요.", address:"부산 남구 대연동 샘플 주소", latitude:35.1319, longitude:129.1019, averagePrice:6000, priceLevel:1, rating:4.3, reviewCount:41, distance:520, walkingMinutes:8, openingHours:"24시간", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:true, tags:["24시간","이불빨래","셀프"], emoji:"🧺" },
  { id:"slow-cafe", name:"느린 오후", category:"카페", description:"콘센트와 1인 좌석이 있어 과제하기 편안한 동네 카페예요.", address:"부산 남구 수영로 인근", latitude:35.136, longitude:129.1068, averagePrice:4500, priceLevel:1, rating:4.7, reviewCount:173, distance:700, walkingMinutes:10, openingHours:"10:00–22:00", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:true, tags:["콘센트","공부","1인좌석"], emoji:"☕" },
  { id:"moon-cvs", name:"문라이트 편의점", category:"편의점", description:"늦은 시간에도 간단한 식사와 생활용품을 살 수 있어요.", address:"부산 남구 용소로 인근", latitude:35.133, longitude:129.1047, averagePrice:5000, priceLevel:1, rating:4.2, reviewCount:35, distance:190, walkingMinutes:3, openingHours:"24시간", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:true, tags:["24시간","ATM","택배"], emoji:"🏪" },
  { id:"daily-box", name:"데일리 생활상자", category:"생활용품", description:"주방·욕실·수납용품을 한 번에 둘러볼 수 있는 생활용품점이에요.", address:"부산 남구 대연동 샘플 주소", latitude:35.1372, longitude:129.1015, averagePrice:9000, priceLevel:1, rating:4.4, reviewCount:97, distance:800, walkingMinutes:11, openingHours:"10:00–21:30", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:false, tags:["자취필수","수납","주방용품"], emoji:"🧻" },
  { id:"campus-atm", name:"캠퍼스 24 ATM", category:"ATM", description:"학교 정문에서 가장 가까운 것으로 설정한 개발용 ATM이에요.", address:"부산 남구 용소로 인근", latitude:35.135, longitude:129.1029, priceLevel:1, rating:4.1, reviewCount:12, distance:230, walkingMinutes:3, openingHours:"07:00–23:30", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:true, tags:["가까운","해외카드","늦게까지"], emoji:"🏧" },
  { id:"warm-noodle", name:"따뜻한 국수집", category:"분식", description:"부담 없는 가격의 국수와 김밥을 혼자 편하게 먹을 수 있어요.", address:"부산 남구 수영로 인근", latitude:35.1322, longitude:129.107, averagePrice:5500, priceLevel:1, rating:4.5, reviewCount:144, distance:640, walkingMinutes:9, openingHours:"10:30–20:00", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:false, tags:["만원이하","혼밥","따뜻한한끼"], emoji:"🍜" },
  { id:"green-grocery", name:"초록 채소가게", category:"마트", description:"1인 가구용 소포장 채소와 과일을 판매하는 동네 가게예요.", address:"부산 남구 대연동 샘플 주소", latitude:35.1308, longitude:129.103, averagePrice:7000, priceLevel:1, rating:4.6, reviewCount:59, distance:740, walkingMinutes:10, openingHours:"08:30–20:30", isOpen:false, soloFriendly:true, studentFriendly:true, foreignerFriendly:false, tags:["소포장","신선식품","동네가게"], emoji:"🥬" },
  { id:"quiet-dental", name:"조용한 치과", category:"병원", description:"예약과 진료 문의가 가능한 치과 샘플 데이터예요.", address:"부산 남구 용소로 인근", latitude:35.1368, longitude:129.1059, priceLevel:2, rating:4.5, reviewCount:88, distance:580, walkingMinutes:8, openingHours:"09:30–18:30", isOpen:true, soloFriendly:true, studentFriendly:false, foreignerFriendly:true, tags:["예약가능","영어응대","치과"], emoji:"🦷" },
  { id:"night-snack", name:"밤참 김밥", category:"분식", description:"늦게까지 영업해 저녁을 놓친 날 들르기 좋은 분식집이에요.", address:"부산 남구 수영로 인근", latitude:35.1345, longitude:129.108, averagePrice:6000, priceLevel:1, rating:4.3, reviewCount:112, distance:860, walkingMinutes:12, openingHours:"10:00–01:00", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:false, tags:["야식","만원이하","포장"], emoji:"🍙" },
  { id:"wash-and-fold", name:"포근 세탁소", category:"세탁소", description:"드라이클리닝과 수선 접수를 함께 할 수 있는 동네 세탁소예요.", address:"부산 남구 대연동 샘플 주소", latitude:35.1299, longitude:129.1054, averagePrice:8000, priceLevel:2, rating:4.6, reviewCount:33, distance:920, walkingMinutes:13, openingHours:"09:00–19:30", isOpen:false, soloFriendly:true, studentFriendly:true, foreignerFriendly:false, tags:["수선","드라이","친절한"], emoji:"👕" },
  { id:"tiny-cafe", name:"한 칸 카페", category:"카페", description:"작지만 조용하고 혼자 머물기 좋은 테이크아웃 중심 카페예요.", address:"부산 남구 용소로 인근", latitude:35.1312, longitude:129.1007, averagePrice:3800, priceLevel:1, rating:4.8, reviewCount:76, distance:680, walkingMinutes:9, openingHours:"08:00–19:00", isOpen:true, soloFriendly:true, studentFriendly:true, foreignerFriendly:true, tags:["테이크아웃","저렴한","조용한"], emoji:"🥤" }
];

export const missions: Mission[] = [
  { id:"m1", day:1, title:"집 근처 편의점 하나 알아두기", description:"늦은 밤 필요한 것이 생겨도 당황하지 않도록 해요.", icon:"🏪", action:"편의점 보기", href:"/places?category=편의점", guardianConcern:"밤늦게 필요한 게 생기면 어떡하려고?", completionReply:"걱정 마. 집 근처 편의점 찾았어!" },
  { id:"m2", day:2, title:"가까운 약국 저장하기", description:"갑자기 아픈 날을 위해 가까운 약국을 챙겨둬요.", icon:"💊", action:"약국 찾기", href:"/places?category=약국", guardianConcern:"갑자기 아프면 어디로 갈지는 알아?", completionReply:"약국 위치도 알아놨어!" },
  { id:"m3", day:3, title:"만원 이하 혼밥 장소 찾기", description:"부담 없이 한 끼 먹을 나만의 장소를 찾아봐요.", icon:"🍚", action:"혼밥 찾기", href:"/places?filter=solo", guardianConcern:"밥은 꼭 챙겨 먹어야 한다.", completionReply:"밥도 잘 챙겨 먹고 있어!" },
  { id:"m4", day:5, title:"장을 볼 마트 찾아보기", description:"걸어서 갈 수 있는 장보기 장소를 알아둬요.", icon:"🛒", action:"마트 보기", href:"/places?category=마트", guardianConcern:"매번 배달시켜 먹지는 않을 거지?", completionReply:"이제 장도 직접 볼 수 있어." },
  { id:"m5", day:7, title:"첫 주 생활비 확인하기", description:"완벽한 기록보다 지금 흐름을 아는 게 먼저예요.", icon:"🧾", action:"생활비 보기", href:"/budget", guardianConcern:"돈 막 쓰면 안 된다.", completionReply:"첫 주 생활비도 확인했어!" },
  { id:"m6", day:10, title:"세탁할 곳 하나 알아두기", description:"이불 빨래가 가능한 곳까지 확인해두면 든든해요.", icon:"🧺", action:"세탁소 보기", href:"/places?category=세탁소" },
  { id:"m7", day:14, title:"자주 가고 싶은 장소 저장하기", description:"내 취향이 담긴 동네 지도를 만들기 시작해요.", icon:"💛", action:"장소 고르기", href:"/places", guardianConcern:"동네는 이제 좀 익숙해졌니?", completionReply:"이제 내가 좋아하는 곳도 생겼어." },
  { id:"m8", day:18, title:"늦은 귀갓길 살펴보기", description:"밝고 큰길을 중심으로 참고 경로를 확인해요.", icon:"🛣️", action:"경로 보기", href:"/route" },
  { id:"m9", day:21, title:"나만의 생활 반경 완성하기", description:"저장한 장소가 모여 나만의 동네가 되었어요.", icon:"🌙", action:"내 지도 보기", href:"/map", guardianConcern:"이제 혼자 사는 건 좀 익숙해졌어?", completionReply:"응. 이제 여기가 조금 내 동네 같아." },
  { id:"m10", day:25, title:"한 달 소비 흐름 돌아보기", description:"가장 많이 쓴 곳과 남은 예산을 살펴봐요.", icon:"📊", action:"분석 보기", href:"/budget/statistics" },
  { id:"m11", day:30, title:"첫 달 돌아보기", description:"낯선 동네가 내 동네가 된 순간을 기록해요.", icon:"🌕", action:"기록 보기", href:"/share", guardianConcern:"잘 지내고 있지?", completionReply:"응. 나 잘 독립했어!" }
];

const today = new Date();
const isoDaysAgo = (days: number) => {
  const date = new Date(today);
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
};

export const defaultTransactions: Transaction[] = [
  {id:"t1",title:"캠퍼스 한끼",amount:6500,category:"식비",date:isoDaysAgo(0),type:"expense"},
  {id:"t2",title:"버스 충전",amount:10000,category:"교통",date:isoDaysAgo(0),type:"expense"},
  {id:"t3",title:"느린 오후",amount:4500,category:"카페",date:isoDaysAgo(1),type:"expense"},
  {id:"t4",title:"달빛 마트",amount:24800,category:"생활",date:isoDaysAgo(1),type:"expense"},
  {id:"t5",title:"토끼덮밥",amount:8500,category:"식비",date:isoDaysAgo(2),type:"expense"},
  {id:"t6",title:"편의점",amount:6200,category:"식비",date:isoDaysAgo(2),type:"expense"},
  {id:"t7",title:"지하철",amount:1600,category:"교통",date:isoDaysAgo(3),type:"expense"},
  {id:"t8",title:"따뜻한 국수집",amount:5500,category:"식비",date:isoDaysAgo(3),type:"expense"},
  {id:"t9",title:"생활용품",amount:18900,category:"생활",date:isoDaysAgo(4),type:"expense"},
  {id:"t10",title:"한 칸 카페",amount:3800,category:"카페",date:isoDaysAgo(4),type:"expense"},
  {id:"t11",title:"밤참 김밥",amount:6000,category:"식비",date:isoDaysAgo(5),type:"expense"},
  {id:"t12",title:"세탁",amount:6000,category:"생활",date:isoDaysAgo(5),type:"expense"},
  {id:"t13",title:"교통카드",amount:5000,category:"교통",date:isoDaysAgo(6),type:"expense"},
  {id:"t14",title:"초록 채소가게",amount:11200,category:"식비",date:isoDaysAgo(6),type:"expense"},
  {id:"t15",title:"기타 생활비",amount:9000,category:"기타",date:isoDaysAgo(6),type:"expense"}
];

export const stageCopy = {
  1: { title:"우리도 오늘 처음이에요.", message:"처음 온 동네라 아직 낯설죠? 가까운 곳부터 하나씩 알아봐요." },
  7: { title:"이제 길을 조금 알 것 같아요!", message:"벌써 일주일이에요. 오늘은 가까운 약국 하나 알아둘까요?" },
  14: { title:"단골집도 하나쯤 생겼나요?", message:"자주 찾게 되는 장소가 생기면 동네가 조금 편안해져요." },
  21: { title:"이제 제법 익숙해졌어요.", message:"내 생활 반경이 만들어지고 있어요. 천천히 둘러봐요." },
  30: { title:"이제 여기도 우리의 동네예요.", message:"우리가 함께한 지도 벌써 한 달이에요. 정말 잘 지냈어요." }
};

export const getStage = (day: number): 1 | 7 | 14 | 21 | 30 => {
  if (day >= 30) return 30;
  if (day >= 21) return 21;
  if (day >= 14) return 14;
  if (day >= 7) return 7;
  return 1;
};
