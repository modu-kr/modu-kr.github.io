# modu-kr.github.io

**모두의 여행·나들이 (modu-kr)** — 국내·해외 인기 여행 코스와 여행 경비 계산기를 제공하는 여행 매거진입니다.

- 라이브 사이트: https://modu-kr.github.io/
- 호스팅: GitHub Pages (`main` / root, HTTPS)

## 구성

| 경로 | 내용 |
| --- | --- |
| `index.html` | 메인 단일 페이지(코스 7개, 예산 매처, 경비 계산기, FAQ, 5개 국어 i18n, GEO 정적 블록) |
| `{jeju,busan,gangneung,tokyo,osaka,danang,bangkok}/index.html` | 도시별 독립 가이드 페이지(일정표·경비 계산기·숙소·티켓 체크리스트·FAQ·JSON-LD) + **신규 3모듈**: 공항↔시내 비교표, 패스·렌터카 본전 계산기, 준비물 6종 체크리스트 |
| `{en,ja,zh,th}/{jeju,...bangkok}/index.html` | **다국어 정적 랜딩 28장** (영·일·중·태 × 7도시). 경로 기반 URL, hreflang 5개 언어 상호 링크, TouristTrip+FAQPage JSON-LD, 3모듈 포함 |
| `city.css` / `city.js` | 도시 페이지 공통 스타일·스크립트(경비 계산기, 체크리스트 저장) |
| `photos/` | 실사 사진 18장 × 640w/1280w (Wikimedia Commons, CC0·PD·CC BY·CC BY-SA) |
| `robots.txt` | 검색·AI 크롤러 허용 정책 + Sitemap 선언 |
| `sitemap.xml` | 정규 URL 36개 (홈 + 한국어 7 + 다국어 28), `xhtml:link` hreflang 포함 |
| `llms.txt` / `llms-full.txt` | AI 검색용 요약·전체 데이터 |
| `ads.txt` | Google AdSense |
| `googleb51124ba16cc4a13.html` | Google Search Console 소유권 확인 파일 |
| `0797770a7109bb46439b344f5ed87246.txt` | IndexNow 키 파일 (Bing 등 즉시 색인 통지) |

## 운영 메모

- 제휴 링크: `index.html` 상단 `AFFILIATE_CONFIG`에서 파트너 ID를 한 번만 채우면 카드·모달·도시 페이지 버튼에 반영됩니다(Trip.com · Klook · Agoda).
  도시·다국어 페이지 버튼은 `build_cities.py` / `build_i18n.py`의 `AFFILIATE` 상수를 씁니다.
- 광고: `index.html` `<head>`의 AdSense 스크립트(`ca-pub-5722243248301893`)와 `ads.txt` 유지.
- 도시 페이지 생성: `/workspace/tmpwork/modu-kr-citygen`의 `cities.py`(데이터) → `build_cities.py`(렌더·sitemap·llms 갱신).
- 5개 국어 번역(메인): `/workspace/tmpwork/modu-kr-i18n-tools`의 `src/*.tsv` 수정 → `load_tsv.py` → `build_i18n.py` → `validate.py`.
- 다국어 랜딩 28장: `/workspace/tmpwork/modu-kr-citygen`의 `build_i18n.py` — `cities.py`(데이터) + `extras.py`(공항/패스 데이터·도시별 현지어 문구) + `l10n.py`(5개 언어 UI) → `{lang}/{slug}/index.html` 생성, `sitemap.xml`·`llms.txt`·`llms-full.txt` 갱신.
- 신규 모듈 데이터 수정: `extras.py`의 `AIRPORTS`(공항↔시내 표) · `PASSES`(패스 가격·1회 요금) → `build_cities.py`(한국어 7p)와 `build_i18n.py`(다국어 28p)가 함께 사용.
- 전수 검증: `python3 validate_site.py` (html5lib strict, JSON-LD, 상대경로, hreflang, 언어 혼입, title 중복) · `python3 test_v2.py <lang>` · `python3 test_mobile.py` (Playwright 실브라우저·390/360px 가로 넘침).

> 모든 예상 경비는 2026년 12월 기준 참고용 추정치이며, 실시간 가격·잔여 좌석은 표시하지 않습니다.
