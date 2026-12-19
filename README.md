# modu-kr.github.io

**모두의 여행·나들이 (modu-kr)** — 12개 도시의 일정·경비·숙소·티켓과 여행 경비 계산기를 제공하는 여행 매거진입니다.

- 라이브 사이트: https://modu-kr.github.io/
- 호스팅: GitHub Pages (`main` / root, HTTPS)
- 최신: v11 (2026-12-19) — 159 URL. 정적 언어별 홈(/en/ /ja/ /zh/ /th/)·언어별 가이드 허브 4개 신설, 홈 5개 언어 첫 화면 리뉴얼(AskBar 검색·TrendChips·TrustStrip·WidgetFrame), 도시 60p·가이드 72p에 Byline/Updated·30초 결론 AnswerBox·who-for 3카드·1인 1일 예산표·월별 날씨표·문맥 AffiliateLine·모바일 StackCard·PhotoCredit 적용. v10-backup 태그로 1분 롤백 가능
- 이전: v10 (2026-12-19) — 151 URL. 도쿄·간사이 공항 이동, 제주 2박 3일 코스, 후쿠오카·삿포로 숙소 지역 가이드 5개 언어 20페이지 추가. 전 151페이지 hreflang(5개 언어+x-default) 상호 링크·og:locale 정비, sitemap.xml에 xhtml:link 추가, 해외 접속자 자동 언어 전환(크롤러 제외)·수동 선택 localStorage 저장
- 이전: v9 (2026-12-19) — 131 URL. 아고다 버튼 제거·Trip.com 호텔 추적 링크 전환, 도쿄·오사카 숙소 지역·일본·동남아 eSIM 3사·방콕·다낭 공항 이동 가이드 5개 언어 15페이지 추가

## 구성 (v4, 81개 URL)

| 경로 | 내용 |
| --- | --- |
| `index.html` | **v4 홈** — 히어로 **Trip Finder**(인원·기간 슬라이더·예산 슬라이더·테마 칩 → 실시간 추천 3곳 + 예상 1인 경비), 12개 도시 컴팩트 카드(지역·테마 필터), 경비 계산기, 도구·가이드 5개 링크, 12개 도시 비교표, FAQ. 5개 언어 전환(i18n 엔진 내장) |
| `{jeju,busan,gangneung,gyeongju,yeosu,tokyo,osaka,danang,bangkok,fukuoka,sapporo,taipei}/index.html` | 한국어 도시 가이드 12장 — 일정표·경비 계산기·숙소 지역·티켓 체크리스트·공항↔시내 비교·패스 본전 계산·준비물 체크리스트·사진·FAQ·JSON-LD |
| `{en,ja,zh,th}/{도시}/index.html` | 다국어 정적 페이지 48장 (4개 언어 × 12도시). 경로 기반 URL, hreflang 5개 언어 상호 링크, TouristTrip+FAQPage JSON-LD |
| `about/`, `privacy/`, `disclosure/` (+`en·ja·zh·th`) | 법적·안내 서브페이지 15장 — 소개·편집 기준, 개인정보처리방침, 제휴·광고 고지·사진 출처(AI 이미지 표기) |
| `tools/budget/`, `tools/pass-calculator/` | 여행 경비·2인1실 시뮬레이터(12개 도시), 교통패스 본전 계산기 |
| `guides/korea-esim/`, `guides/incheon-to-seoul/`, `guides/japan-esim/` | eSIM·유심 가이드, 인천공항 → 서울 이동 비교, 일본 eSIM·교통패스 가이드 |
| `v11.css` / `v11.js` / `search-index.json` | v11 공통 컴포넌트 CSS·JS(AskBar 검색, 허브 필터, WidgetFrame 지연 로드)와 정적 검색 인덱스 142항목 |
| `en/index.html`, `ja/index.html`, `zh/index.html`, `th/index.html` | 정적 언어별 홈 4장 (self-canonical, hreflang 6, og:locale) |
| `{en,ja,zh,th}/guides/index.html` | 언어별 가이드 허브 4장 (번역 가이드 13개 카드 + 카테고리 필터 + 한국어 전용 7개 안내) |
| `city.css` / `city.js` | 도시 페이지 공통 v3/v4 스타일·스크립트 (경비 계산기, 체크리스트 저장) |
| `photos/` | 사진 92장 — 기존 7개 도시는 Wikimedia Commons(CC0·PD·CC BY·CC BY-SA) 1280w/640w, 신규 5개 도시는 이미지 생성 AI 4컷씩 1280w/640w |
| `sitemap.xml` | 81개 URL (홈 1 + 한국어 도시 12 + 다국어 48 + 도구·가이드 5 + 법적 15) |
| `llms.txt` / `llms-full.txt` | AI 검색용 요약·전체 데이터 (12개 도시·81 URL) |
| `robots.txt` | 검색·AI 크롤러 허용 정책 + Sitemap 선언 |
| `ads.txt` | Google AdSense (`ca-pub-5722243248301893`) |
| `googleb51124ba16cc4a13.html` | Search Console 소유권 확인 파일 |
| `0797770a7109bb46439b344f5ed87246.txt` | IndexNow 키 파일 |

## 운영 메모

- **제휴 링크**: 도시 페이지의 Klook(`aid=148742`)·Trip.com(`Allianceid=11761380`, `SID=338677410`) 버튼과 `index.html` 여행 검색 섹션의 공식 위젯(Klook·Aviasales·Airalo·Trip.com 호텔 검색)이 추적 링크로 연결됩니다. 도구·가이드 페이지는 `window.AFFILIATE_CONFIG`의 파트너 ID로 버튼 링크를 만듭니다. 116개 페이지 `<head>`에 Travelpayouts Drive 소유 확인 스크립트(`emrldtp.com/NjE5MTY1.js?t=619165`)가 들어 있습니다.
- **광고**: 모든 페이지 `<head>`의 AdSense 스크립트와 `ads.txt` 유지.
- **사진**: 신규 5개 도시(경주·여수·후쿠오카·삿포로·타이베이)는 AI 생성 이미지이며, 사진 캡션과 `/disclosure/`에 AI 사용 사실을 표기합니다. 실존 인물·타사 로고·상표·워터마크·문자는 넣지 않았습니다.
- **생성기**:
  - 도시 페이지(한국어·다국어): `/workspace/tmpwork/modu-kr-v4-gen/` (`build_cities.py` → `build_i18n.py`)
  - 홈: `/workspace/tmpwork/modu-kr-v4-work/homegen/` (`build_v4.py`)
  - 도구·가이드: `/workspace/tmpwork/modu-kr-v4-work/niche/src/` (`build.py`)
  - 법적 페이지: `/workspace/tmpwork/modu-kr-v4-work/gen_legal.py`
  - GEO 자산(sitemap·llms): `/workspace/tmpwork/modu-kr-v4-work/gen_geo.py`
  - 전체 재생성: `/workspace/tmpwork/modu-kr-v4-work/build_all.sh`
  - 검증: `verify_v4.py`(정적) · `verify_browser.py`(390/1280 실브라우저)

> 모든 예상 경비는 2026년 12월 기준 참고용 추정치이며, 실시간 가격·잔여 좌석은 표시하지 않습니다.
