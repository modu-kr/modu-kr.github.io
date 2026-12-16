# modu-kr.github.io

**모두의 여행·나들이 (modu-kr)** — 국내·해외 인기 여행 코스와 여행 경비·교통패스 계산기를 제공하는 여행 매거진입니다.

- 라이브 사이트: https://modu-kr.github.io/
- 호스팅: GitHub Pages (`main` / root, HTTPS)

## 구성

| 경로 | 내용 |
| --- | --- |
| `index.html` | 메인 단일 페이지 — **v3 스타트업 개편본**(실시간 예산 카드, 코스 스토리, 세로 타임라인 모달, 랭킹 매처, 3자리 콤마 계산기, 5개 국어 i18n, GEO 정적 블록) + **도구·가이드 5개 링크 섹션 `#tools`**(5개 언어) |
| `{jeju,busan,gangneung,tokyo,osaka,danang,bangkok}/index.html` | 도시별 독립 가이드 페이지(일정표·경비 계산기·숙소·티켓 체크리스트·FAQ·JSON-LD) + 공항↔시내 비교표, 패스·렌터카 본전 계산기, 준비물 6종 체크리스트 |
| `{en,ja,zh,th}/{jeju,...bangkok}/index.html` | 다국어 정적 랜딩 28장 (영·일·중·태 × 7도시). 경로 기반 URL, hreflang 5개 언어 상호 링크, TouristTrip+FAQPage JSON-LD, 3모듈 포함 |
| `tools/budget/index.html` | 여행 경비·2인1실 시뮬레이터 (`/tools/budget/`) |
| `tools/pass-calculator/index.html` | 교통패스 본전 계산기 — 도쿄 메트로·오사카 주유패스·비짓부산·BTS·제주 렌터카 (`/tools/pass-calculator/`) |
| `guides/korea-esim/index.html` | 한국 eSIM·유심 가이드 (`/guides/korea-esim/`) |
| `guides/incheon-to-seoul/index.html` | 인천공항 → 서울 이동 비교 (`/guides/incheon-to-seoul/`) |
| `guides/japan-esim/index.html` | 일본 eSIM·교통패스 가이드 (`/guides/japan-esim/`) |
| `city.css` / `city.js` | 도시 페이지 공통 v3 스타일·스크립트 (경비 계산기, 체크리스트 저장) |
| `photos/` | 실사 사진 26종 × 640w/1280w = 52장 (Wikimedia Commons, CC0·PD·CC BY·CC BY-SA) |
| `robots.txt` | 검색·AI 크롤러 허용 정책 + Sitemap 선언 |
| `sitemap.xml` | 정규 URL 41개 (홈 1 + 한국어 도시 7 + 다국어 도시 28 + 도구·가이드 5), XSD 표준 준수 |
| `llms.txt` / `llms-full.txt` | AI 검색용 요약·전체 데이터 (도구·가이드 5페이지 포함) |
| `ads.txt` | Google AdSense |
| `googleb51124ba16cc4a13.html` | Google Search Console 소유권 확인 파일 |
| `0797770a7109bb46439b344f5ed87246.txt` | IndexNow 키 파일 (Bing 등 즉시 색인 통지) |

## 운영 메모

- 제휴 링크: `index.html` 상단 `AFFILIATE_CONFIG` / `tools/*`·`guides/*` 페이지의 `window.AFFILIATE_CONFIG`에서 파트너 ID를 채우면 버튼에 반영됩니다(Trip.com · Klook · Agoda). 현재 ID는 빈 값이라 각 파트너 공식 홈으로 연결됩니다.
- 광고: 모든 페이지 `<head>`의 AdSense 스크립트(`ca-pub-5722243248301893`)와 `ads.txt` 유지.
- 메인 생성기: `/workspace/tmpwork/modu-kr-v3-redesign/tools/` (`src/` 수정 → `build.py` → `validate.py` → `audit.py`).
- 도시 페이지 생성기: `/workspace/tmpwork/modu-kr-citygen/`.
- 도구·가이드 5페이지 생성기: `/workspace/tmpwork/modu-kr-niche-pages/src/` (`build.py`, `verify.py`).
- 전수 검증: `/workspace/tmpwork/modu-kr-final-verify/verify_final.py`(정적)·`verify_browser.py`(390px 실브라우저).

> 모든 예상 경비는 2026년 12월 기준 참고용 추정치이며, 실시간 가격·잔여 좌석은 표시하지 않습니다.
