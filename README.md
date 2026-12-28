# tiny-tools

설치, 빌드, 서버 없이 브라우저에서 바로 쓰는 초경량 툴 모음.

## 여는 법

- 로컬: `index.html` 더블클릭
- 웹: GitHub Pages 배포 후 저장소 URL 접속

## 툴 추가 규칙

1. `툴이름/index.html` 단일 파일로 작성 (CSS/JS 인라인, 외부 의존성 없음). 오프라인 설치가 필요한 툴만 `sw.js`, `manifest.webmanifest`, `icon.png`, `icon-192.png`, `favicon.png` 추가 허용
2. 루트 `index.html` 목록에 링크 추가 (`툴이름/index.html`까지 적어야 로컬에서도 열림)
3. `PRD.md`에 섹션 추가
4. 화면은 `DESIGN.md`를 따름

사용법은 각 툴 안의 '도움말'에 둠.
