# 첫 달 (First Moon)

낯선 지역에 온 자취생이 새로운 동네에서 보내는 첫 30일을 달토끼 보름이와 함께 적응해 나가는 모바일 우선 웹앱 MVP입니다.

## 실행

```bash
pnpm install
pnpm dev
```

또는 npm을 사용할 수 있습니다.

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 환경 변수

현재 MVP는 환경 변수 없이 모든 기능이 동작합니다. `.env.example`에는 향후 Supabase와 지도 API 연동을 위한 선택 항목이 준비되어 있습니다.

## 구현 범위

- 이사 날짜 기준 Day 1–30 계산과 5단계 보름이 상태
- 6단계 온보딩
- 오늘의 미션과 11개 적응 가이드
- 16개 개발용 샘플 장소, 검색·필터·정렬·상세·즐겨찾기
- 예산 요약, 지출 추가·삭제, 예상 월말 지출, 소비 분석
- 즐겨찾기/조회 기반 생활 반경
- 3가지 Mock 이동 경로와 안전 고지
- 1:1 및 9:16 공유 카드, Canvas PNG 생성, Web Share API와 저장 fallback
- localStorage 기반 상태 유지

## 데이터와 연동

`lib/data.ts`의 장소, 거래, 미션, 경로 표현은 모두 Mock입니다. Supabase 환경 변수는 아직 실제 클라이언트에 연결하지 않았으며, 지도 역시 실제 위치·안전 데이터를 사용하지 않습니다.

운영 전에는 실제 장소 API/검수 데이터, 지도 SDK, 가로등·CCTV 등 공공데이터, Supabase Auth/PostgreSQL/RLS를 연결해야 합니다.
