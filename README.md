# SEBOT GAMES — 공식 소개 & 개발일지 페이지

인디 게임 스튜디오 **SEBOT GAMES**의 두 게임을 소개하는 정적 사이트입니다.

1. **《달빛그림자 : 되감는 밤》** — 한국 민속 달빛 공포 + 시간 되감기 뱀서류 · Android / Steam 데모 예정
2. **《루프마트 02:00》** — 심야 편의점 루프 경영 타이쿤 · v12 테스트 빌드

- 🌐 라이브(예정): https://sebot-games-hub.vercel.app/
- 🧵 소식·문의: https://www.threads.com/@value_picker_

## 구성

| 섹션 | 내용 |
| --- | --- |
| Hero | 두 게임의 실제 스크린샷(폰 목업)과 한 줄 소개 |
| `#games` | 게임 01 《달빛그림자 : 되감는 밤》 · 게임 02 《루프마트 02:00》 — 특징, 실제 인게임 스크린샷 갤러리(라이트박스) |
| `#devlog` | 2026.12.08 ~ 2026.12.17 개발 타임라인 + 다음 목표 |
| `#about` | 스튜디오 소개 + Threads `@value_picker_` 연락 카드 |

## 실제 스크린샷 출처

`assets/`의 모든 이미지는 개발 중인 실제 빌드에서 촬영한 화면입니다. (없는 이미지를 지어내지 않았습니다.)

| 파일 | 출처 |
| --- | --- |
| `moonshade-intro.webp` | `달빛그림자 : 되감는 밤` Ver 2.6.2 인트로 화면 |
| `moonshade-menu.webp` | `달빛그림자 : 되감는 밤` Ver 2.6.2 메인 메뉴 |
| `moonshade-gameplay.webp` | `달빛그림자 : 되감는 밤` Ver 2.6.2 1스테이지 플레이 |
| `moonshade-clear.webp` | `달빛그림자 : 되감는 밤` Ver 2.6.1 2스테이지 클리어 · 스킬별 DPS |
| `loopmart-gameplay.webp` | `루프마트 02:00` v12 골목점 플레이 |
| `loopmart-branch.webp` | `루프마트 02:00` v12 시부야 지점 플레이 |

원본 PNG는 `work/moonshade-v262/`, `work/moonshade-v261/`, `work/loopmart-v12/`에 있습니다.

## 기술 스택

- HTML + CSS + 바닐라 JS (빌드 도구·프레임워크·외부 폰트 없음)
- `index.html` · `styles.css` · `app.js` · `favicon.svg` · `og-image.png` · `robots.txt` · `sitemap.xml` · `assets/*.webp`

## 로컬에서 보기

```bash
open index.html
# 또는
python3 -m http.server 8080   # → http://localhost:8080
```

## Vercel 배포

Vercel에서 이 저장소를 Import 하면 프레임워크 없음(Other) · 빌드 명령 없음 · 출력 디렉터리 `.`
그대로 정적 사이트로 배포됩니다.
