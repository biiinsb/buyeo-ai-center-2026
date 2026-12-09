# AI 낙서 탐정 에셋 제작 체크리스트

제작 진행 현황을 기록한다. 최종 파일을 저장하고 파일명과 규격을 확인한 뒤 해당 항목을 `[x]`로 바꾼다. 화면 배치와 디자인 기준은 [에셋 가이드](ASSET-GUIDE.md)를 참고한다. 파일 경로는 `app/src/assets/` 기준이다.

## P0 먼저 제작 · 5개

- [x] `illustrations/hero-doodle-detective.webp` — 대기 화면 메인 일러스트 · 1200×880, 투명
- [x] `mascot/detective-welcome.webp` — 환영 표정 · 512×512, 투명
- [x] `mascot/detective-thinking.webp` — 추측 중 표정 · 512×512, 투명
- [x] `mascot/detective-recognized.webp` — 알아봤을 때 표정 · 512×512, 투명
- [x] `mascot/detective-unsure.webp` — 아직 모르겠을 때 표정 · 512×512, 투명

## P1 안내 그림과 아이콘 · 12개

### 머신러닝 소개 그림 · 360×360, 투명

- [x] `illustrations/learn-examples.webp` — 여러 사람이 그린 낙서 모음
- [x] `illustrations/learn-pixel-grid.webp` — 낙서를 작은 칸 그림으로 변환
- [x] `illustrations/learn-best-guess.webp` — 후보 중 가장 비슷한 것 선택

### 게임 방법 그림 · 360×360, 투명

- [x] `illustrations/guide-draw.webp` — 손가락으로 그리기
- [x] `illustrations/guide-undo.webp` — 한 획 지우기
- [x] `illustrations/guide-guess.webp` — AI 예상이 바뀌는 모습

### 조작 및 상태 아이콘 · 48×48 뷰박스

- [x] `icons/action-undo.svg` — 한 획 지우기
- [x] `icons/action-clear.svg` — 전체 지우기
- [x] `icons/action-skip.svg` — 건너뛰기
- [x] `icons/status-recognized.svg` — 알아봄
- [x] `icons/status-timeout.svg` — 시간 종료
- [x] `icons/status-skipped.svg` — 건너뜀

## P2 선택 효과음 · 3개

- [x] `audio/start.ogg` — 체험 시작 · 0.3~0.6초, 모노
- [x] `audio/recognized.ogg` — 인식 성공 · 0.4~0.8초, 모노
- [x] `audio/round-complete.ogg` — 회차 완료 · 0.7~1.2초, 모노
