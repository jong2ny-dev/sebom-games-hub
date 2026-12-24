# SE_BOT GAMES — 공식 소개 & 개발일지 페이지

**코딩 1도 모르는 1인 개발자**가 AI 팀원들과 밤새 게임을 만드는 1인 개발 채널 **SE_BOT 게임즈**의 두 게임을 소개하는 정적 사이트입니다.

1. **《달빛그림자 : 되감는 밤》** — 한국 민속 달빛 공포 + 시간 되감기 뱀서류 · Ver 2.6.8 테스트 빌드 (Android / Steam 데모 예정)
2. **《루프마트 02:00》** — 심야 편의점 루프 경영 타이쿤 · v16 테스트 빌드 (약 1,047만 가지 조합형 손님 · 도깨비 v2 · 해외 8지점 현지화)

- 🌐 라이브: https://sebot-games-hub.vercel.app/
- 🧵 Threads 소식·문의: https://www.threads.com/@se_bot_games
- 📗 네이버 블로그: https://blog.naver.com/alldayzz
- 📘 티스토리: https://blog4550.tistory.com

## 구성

| 섹션 | 내용 |
| --- | --- |
| Hero | 두 게임의 실제 스크린샷(폰 목업)과 한 줄 소개 |
| `#games` | 게임 01 《달빛그림자 : 되감는 밤》 · 게임 02 《루프마트 02:00》 — 특징, 실제 인게임 스크린샷 갤러리(라이트박스) |
| `#devlog` | **개발일지(현재 공개 1호~10호)** — 이미 발행된 1호(첫 인사)·2호(달빛그림자 시작)·3호(되감기 규칙이 세 번 바뀐 이야기)·4호(무기 10종 — 다섯 속성 × 공격·방어 5:5, 방어형도 반격한다)·5호(3명에서 10명으로 — '전신 통프레임'이라는 모션 규칙)·6호(6.5초 개기월식 인트로 — 화면을 눌러도 넘어가지 않게)·7호('그렇게 안 어렵던데' — 자동 시험 대신 직접 해 본 손맛)·8호(되감기는 '진짜 과거'로 — 역재생 24Hz와 스킬별 DPS 패널)·9호(PlayTest 0.1.0 — 광고는 '보면 이어지는' 버튼 한 줄뿐)·10호(12월 16일, 게임 하나 만들던 곳에 팀이 생겼다 — 무한 방치형 4종과 16비트 도트)를 노출. 11호~28호는 블로그 원본 DB에 보관 중이며 추후 다시 공개 예정. 카테고리 필터·정렬·상세 모달(라이트박스·이전/다음 글·딥링크 `#devlog-b4`) 유지. 3호 상세 모달에는 네이버·티스토리 원문 링크 버튼이, 4호·5호·6호·7호·8호·9호·10호에는 네이버·티스토리·쓰레드 원문 링크 버튼이 붙는다 |
| `#devlog #roadmap` | **NEXT · 출시 로드맵** — 출시까지 6단계(P1~P6)와 현재 위치 P1, 두 게임의 최신 상태(Ver 2.6.8 · v16)와 다음 목표 |
| `#about` | 만드는 사람(1인 개발자 + AI 팀원) 소개 + 3채널(Threads `@se_bot_games`, 네이버 블로그 `alldayzz`, 티스토리 `blog4550`) 연락 카드 |

## 개발일지 데이터 (현재 공개 1~10호)

개발일지 본문과 스크린샷은 블로그 앱 원본(`work/sebot-blog-app/index.html`의 `DB.posts`)에서 자동 생성합니다.

```bash
python3 work/vercel-games-hub-devlog-build/build_devlog.py
```

- `devlog-data.js` — `window.SEBOT_DEVLOG` (공개 10편 본문 HTML + 메타데이터, `devlog-data.js`는 생성 파일이라 직접 수정하지 않음)
- `assets/devlog/` — 공개된 1~10호에 실린 실제 스크린샷 (원본 블로그 DB에서 추출)
- 원문 링크 — `build_devlog.py`의 `POST_SOURCE_LINKS`에 호수별 `naver`/`tistory`/`threads` URL을 적으면 상세 모달 상단에 `네이버 블로그 원문`·`티스토리 원문`·`쓰레드 원문` 버튼이 자동으로 생긴다(현재 3호 네이버·티스토리, 4호·5호·6호·7호·8호·9호·10호 네이버·티스토리·쓰레드 링크 반영).
- 원고의 `[사진 N · 파일명] / ▲ 캡션 / 대체텍스트: …` 복사용 마커는 웹사이트에 노출하지 않고, 실제 이미지(`<figure>`)와 캡션으로 렌더링합니다. `대체텍스트`는 `img alt`로 들어갑니다.

## 실제 스크린샷 출처

`assets/`의 모든 이미지는 개발 중인 실제 빌드에서 촬영한 화면입니다. (없는 이미지를 지어내지 않았습니다.)

| 파일 | 출처 |
| --- | --- |
| `moonshade-intro.webp` | `달빛그림자 : 되감는 밤` Ver 2.6.2 인트로 화면 |
| `moonshade-menu.webp` | `달빛그림자 : 되감는 밤` Ver 2.6.2 메인 메뉴 |
| `moonshade-gameplay.webp` | `달빛그림자 : 되감는 밤` Ver 2.6.2 1스테이지 플레이 |
| `moonshade-clear.webp` | `달빛그림자 : 되감는 밤` Ver 2.6.1 2스테이지 클리어 · 스킬별 DPS |
| `loopmart-golmok-v13.webp` | `루프마트 02:00` v13 골목점 플레이 |
| `loopmart-shibuya-v13.webp` | `루프마트 02:00` v13 3호점 시부야 플레이 |
| `loopmart-manhattan-v13.webp` | `루프마트 02:00` v13 5호점 맨해튼 플레이 |
| `devlog/52-loopmart-v16-kr.webp` | `루프마트 02:00` v16 골목점 — 조합형 손님 5명 |
| `devlog/53-loopmart-v16-dokkaebi.webp` | `루프마트 02:00` v16 골목점 — 도깨비 v2 |
| `devlog/54-loopmart-v16-global.webp` | `루프마트 02:00` v16 맨해튼점 — 해외 현지화 + 도깨비 v2 |
| `devlog/*` (그 외) | 공개된 개발일지(1~10호)에 실린 실제 빌드 스크린샷 |
| `loopmart-gameplay.webp` | (v12 기록용, 페이지에서 미사용) `루프마트 02:00` v12 골목점 플레이 |
| `loopmart-branch.webp` | (v12 기록용, 페이지에서 미사용) `루프마트 02:00` v12 시부야 지점 플레이 |

원본 PNG는 `work/moonshade-v262/`, `work/moonshade-v261/`, `work/loopmart-v13/`(`branch-kr0-골목.png`·`branch-jp0-시부야.png`·`branch-us0-맨해튼.png`), `work/loopmart-v12/`에 있습니다.

## 출시 로드맵 출처

`work/game-team/REAL-DEV-ROADMAP-2026-12-19.md`의 공개용 요약입니다. 내부 운영 메모·팀원 이름은 넣지 않고, 게이머·방문자용 단계(P1 개발·마감 → P2 1,000인 최종 검증 → P3 출시 인프라 → P4 데모·체험 → P5 정식 출시 → P6 라이브 운영)와 두 게임의 최신 빌드(Ver 2.6.8 · v16)만 담았습니다.

## 기술 스택

- HTML + CSS + 바닐라 JS (빌드 도구·프레임워크·외부 폰트 없음)
- `index.html` · `styles.css` · `app.js` · `devlog-data.js` · `favicon.svg` · `og-image.png` · `robots.txt` · `sitemap.xml` · `assets/*.webp` · `assets/devlog/*`

## 로컬에서 보기

```bash
open index.html
# 또는
python3 -m http.server 8080   # → http://localhost:8080
```

## Vercel 배포

Vercel에서 이 저장소를 Import 하면 프레임워크 없음(Other) · 빌드 명령 없음 · 출력 디렉터리 `.`
그대로 정적 사이트로 배포됩니다. `main` 브랜치에 푸시하면 자동으로 프로덕션 배포됩니다.
