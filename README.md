# ccusage

This is a copy of [ryoppippi/ccusage](https://github.com/ryoppippi/ccusage) (MIT). Original author: ryoppippi.

> Claude Code 토큰 사용량 및 비용 분석 도구 - 한국어 버전

## 소개

ccusage는 Claude Code의 토큰 사용량과 비용을 로컬 JSONL 파일에서 분석하는 명령줄 도구입니다. 한국 개발자를 위해 한국어 지원과 시간대 최적화를 제공하며, [ryoppippi/ccusage](https://github.com/ryoppippi/ccusage)에서 영감을 받아 개발되었습니다.

## 기능

- 📊 **일별 리포트**: 날짜별 토큰 사용량과 비용 분석
- 📅 **월별 리포트**: 월별 토큰 사용량과 비용 집계
- 💬 **세션 리포트**: 대화 세션별 사용량 그룹핑
- ⏰ **5시간 블록 리포트**: Claude의 빌링 윈도우 내 사용량 추적
- 🤖 **모델 추적**: 사용 중인 Claude 모델 확인 (Opus, Sonnet 등)
- 📊 **모델별 분석**: `--breakdown` 플래그로 모델별 비용 분석
- 📅 **날짜 필터링**: `--since`와 `--until`로 날짜 범위 필터
- 🎨 **아름다운 출력**: 컬러풀한 테이블 형태의 디스플레이
- 📄 **JSON 출력**: `--json` 플래그로 구조화된 데이터 출력
- 💰 **비용 추적**: 일/월/세션별 USD 비용 표시
- 🌍 **한국어 지원**: 한국 시간대 및 한국어 인터페이스

## 설치

### NPM을 통한 전역 설치

```bash
npm install -g ccusage
```

### 직접 실행 (설치 없이)

```bash
# npx 사용
npx ccusage@latest

# 또는 pnpm 사용
pnpm dlx ccusage@latest
```

## 사용법

```bash
# 기본 사용법
ccusage          # 일별 리포트 (기본값)
ccusage daily    # 일별 토큰 사용량과 비용
ccusage monthly  # 월별 집계 리포트
ccusage session  # 대화 세션별 사용량
ccusage blocks   # 5시간 빌링 윈도우

# 필터링과 옵션
ccusage daily --since 20250525 --until 20250530
ccusage daily --json  # JSON 출력
ccusage daily --breakdown  # 모델별 비용 분석

# 프로젝트 분석
ccusage daily --instances  # 프로젝트/인스턴스별 그룹핑
ccusage daily --project myproject  # 특정 프로젝트 필터
```

## 개발

### 로컬 개발 환경 설정

```bash
# 리포지토리 클론
git clone https://github.com/junetapa-juncheol/ccusage.git
cd ccusage

# 의존성 설치
npm install

# 개발 모드 실행
npm run dev

# 빌드
npm run build

# 빌드된 버전 실행
npm start
```

### 프로젝트 구조

```
ccusage/
├── src/
│   ├── commands/           # CLI 명령어들
│   ├── lib/               # 유틸리티 라이브러리
│   ├── types/             # TypeScript 타입 정의
│   └── index.ts           # 메인 엔트리 포인트
├── dist/                  # 빌드 결과물
├── package.json
├── tsconfig.json
└── README.md
```

## 기여하기

1. 이 리포지토리를 포크하세요
2. 기능 브랜치를 생성하세요 (`git checkout -b feature/amazing-feature`)
3. 변경사항을 커밋하세요 (`git commit -m 'Add some amazing feature'`)
4. 브랜치에 푸시하세요 (`git push origin feature/amazing-feature`)
5. Pull Request를 생성하세요

## 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 관련 프로젝트

- [ryoppippi/ccusage](https://github.com/ryoppippi/ccusage) - 원본 프로젝트
- [junetapa.com](https://junetapa.com) - 개발자 블로그

## 지원

이슈가 있거나 기능 요청이 있으시면 [GitHub Issues](https://github.com/junetapa-juncheol/ccusage/issues)에 등록해 주세요.

---

Made with ❤️ by [junetapa-juncheol](https://github.com/junetapa-juncheol)
