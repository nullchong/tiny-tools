# CLAUDE.md

## 커밋 요청 시 절차

1. `PRD.md` 업데이트 (아래 범위 기준)
2. 아래 구조지도가 최신이 아니면 업데이트
3. 한글로 commit
4. 완료 응답: `PRD 업데이트 및 커밋 완료`
5. 오류 발생 시 해결 여부도 함께 보고

## PRD 업데이트 범위

- 이번 커밋으로 충족된 마일스톤 완료 기준 체크박스 → `[x]`
- 명세(요구사항) 변경 시 문서 버전 올리고 변경 이력에 한 줄 추가
- 해당 사항 없으면 PRD 수정하지 않음

## 커밋 메시지

- 형식: `gitmoji 한글 제목` (예: `💄 스타일 수정`, `✨ 새로운 기능`)
- Conventional Commits 타입 접두어(`feat:`, `style:` 등) 붙이지 말 것. `💄 style: 스타일 수정` ❌
- 변경 성격에 맞는 gitmoji 사용
- `Co-Authored-By:` 적지 말 것
- PowerShell here-string(`@'...'@`) 사용 금지. 변수에 담아 사용:

```powershell
$msg = "✨ 제목`n`n- 항목1`n- 항목2"; git commit -m $msg
```

## 문장 작성

- 가운뎃점(`·`) 나열 금지. 와/과, 및, 또는 사용
- 예: `PRD·구조지도 업데이트` ❌ → `PRD와 구조지도 업데이트` ✅, `키·시크릿` ❌ → `키 또는 시크릿` ✅

## 디자인

- 화면을 만들거나 고치기 전에 `DESIGN.md`를 읽고 따를 것
- 디자인 규칙이 바뀌면 `DESIGN.md`도 함께 수정

## 금지 사항

- `git push` 금지
- 사용자의 명시적 지시 전 코드 작성 금지 (PRD 상태 참고)
- 비밀값 저장소 반입 금지: 서비스 계정 키, OAuth 시크릿, 웹훅 URL, 세션 키, Turnstile 시크릿, `.env`
- `.gitignore`를 가장 먼저 생성

## 구조지도

```
index.html              툴 목록 페이지 (각 툴 링크)
profile.webp            메인 화면 프로필 그림 (256px)
favicon.png             메인 화면 브라우저 탭 아이콘 (동그란 프로필 그림)
README.md               소개, 여는 법, 툴 추가 규칙
PRD.md                  공통 원칙과 툴별 요구사항
CLAUDE.md               작업 규칙
DESIGN.md               공통 디자인 가이드 (색, 배치, 버튼, 아이콘, 문구)
todo.md                 다음에 만들 툴 후보
.gitignore              비밀값과 OS 파일 제외
audio-player/index.html 오디오 재생기 (m4a 재생, 단축키, 배속)
png-compressor/index.html 이미지 줄이기 (PNG, JPG, WebP의 크기와 용량, 여러 장 처리)
link-archive/index.html 링크 아카이브 (카테고리, 여러 줄 추가, JSON 백업)
silent-camera/index.html 무음 카메라 (셔터음 없는 촬영, 여러 장 저장)
silent-camera/sw.js     무음 카메라 오프라인 실행
silent-camera/manifest.webmanifest 무음 카메라 설치 정보
silent-camera/icon.png  무음 카메라 홈 화면 아이콘 (512px, 연분홍 배경)
silent-camera/icon-192.png 무음 카메라 안드로이드용 작은 아이콘
music-player/index.html 음악 재생기 (연속 재생, 오프라인 실행, CRD 모드)
music-player/sw.js      음악 재생기 오프라인 실행
music-player/manifest.webmanifest 음악 재생기 안드로이드 설치 정보
music-player/icon.png   음악 재생기 홈 화면 아이콘 (연분홍 배경)
music-player/favicon.png 음악 재생기 브라우저 탭 아이콘 (투명 배경)
```
