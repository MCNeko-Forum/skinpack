# 마인크래프트 베드락 에디션 스킨 팩 제작기

[English](../README.md) | [简体中文](README_ZH_HANS.md) | [梗体中文](README_ZH_MEME.md) | [繁體中文](README_ZH_HANT.md) | [粵語](README_YUE.md) | [日本語](README_JA.md) | **한국어** | [Русский](README_RU.md) | [Bahasa Indonesia](README_ID.md) | [Deutsch](README_DE.md)

**온라인 데모**: <https://www.mcneko.com/tools/skinpack/>

순수 프론트엔드 마인크래프트 베드락 에디션 스킨 팩 제작 도구: 브라우저에서 스킨을 미리 보고, 스킨 목록을 관리하고, 게임에 바로 가져올 수 있는 `.mcpack` 스킨 팩을 원클릭으로 내보내세요. 설치할 프로그램은 없습니다.

## 기능

- **3D 스킨 미리보기** — skinview3d 기반 실시간 렌더링, 안쪽/바깥쪽 레이어 지원, 드래그로 회전, 스크롤로 확대/축소, 걷기 애니메이션 포함.
- **여러 스킨 관리** — PNG 여러 장을 한 번에 추가 가능, 상단 표시 영역에 한 번에 하나씩 표시, 좌우 화살표로 전환.
- **플레이어 이름 가져오기** — Java 에디션 플레이어 이름을 입력하면 스킨을 온라인으로 다운로드하여 스킨 팩에 추가, 스킨 이름에 플레이어 이름이 자동 입력됨.
- **가는 팔 모델 자동 인식** — 스킨 추가 시 팔 너비(가는 팔/클래식) 자동 감지, 결과를 수동으로 수정 가능.
- **스킨별 설정** — 스킨마다 표시 이름과 모델 유형을 사용자 지정 가능.
- **원클릭 내보내기** — `manifest.json`, `skins.json`, 스킨 PNG, 중국어/영어 언어 파일, 고정 커버 이미지 `static/pack_icon.png`를 포함한 `.mcpack` 생성, 게임에 바로 가져오기 가능.

## 사용 방법

1. 브라우저에서 페이지 열기 (https 또는 localhost 환경 필요).
2. "스킨 가져오기"를 클릭하고 64x64 / 128x128 스킨 PNG를 하나 이상 선택.
3. 아래에 스킨 팩 이름 입력 (내보낼 파일 이름).
4. ".mcpack 내보내기" 클릭 후 다운로드한 파일을 마인크래프트 베드락 에디션에 가져오기.

## 로컬 개발

```powershell
node serve.mjs   # https://localhost:5177 시작 (HTTP http://localhost:5176은 호스트 이름에 따라 리디렉션, 로컬 SSL 인증서 필요)
node test-zip.mjs # zip 생성기 자체 테스트 실행
```

## 기술 스택

- [MDUI 2](https://www.mdui.org/) — Material Design 3 컴포넌트 라이브러리
- [skinview3d](https://github.com/bs-community/skinview3d) — 마인크래프트 스킨 3D 렌더링
- 의존성 없는 내장 zip 생성기(`static/js/zip.js`), 빌드 단계 없음, npm 의존성 없음

## 라이선스

이 프로젝트는 [MIT License](../LICENSE)에 따라 오픈 소스입니다.
