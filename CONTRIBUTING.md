# 기여하기 (Contributing)

ccusage 프로젝트에 기여해주셔서 감사합니다! 이 가이드는 프로젝트에 기여하는 방법을 설명합니다.

## 개발 환경 설정

### 필요 조건

- Node.js 18.0.0 이상
- npm 또는 yarn
- Git

### 설치

1. 리포지토리 포크
```bash
# GitHub에서 fork 한 후
git clone https://github.com/your-username/ccusage.git
cd ccusage
```

2. 의존성 설치
```bash
npm install
```

3. 개발 환경에서 실행
```bash
npm run dev
```

## 개발 워크플로우

### 브랜치 전략

- `main`: 안정적인 릴리스 브랜치
- `feature/*`: 새 기능 개발
- `fix/*`: 버그 수정
- `docs/*`: 문서 업데이트

### 커밋 컨벤션

[Conventional Commits](https://www.conventionalcommits.org/) 형식을 사용합니다:

```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: 새 기능
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 포매팅 (기능에 영향 없음)
- `refactor`: 코드 리팩토링
- `test`: 테스트 추가/수정
- `chore`: 빌드/도구 관련 변경

**예시:**
```
feat(daily): add model breakdown option

Add --breakdown flag to daily command to show per-model cost analysis
with Korean localization support.

Closes #123
```

### Pull Request 가이드라인

1. **브랜치 생성**
```bash
git checkout -b feature/amazing-feature
```

2. **변경사항 구현**
   - 코드 작성
   - 테스트 추가 (해당하는 경우)
   - 문서 업데이트

3. **커밋**
```bash
git add .
git commit -m "feat: add amazing feature"
```

4. **푸시 및 PR 생성**
```bash
git push origin feature/amazing-feature
```

## 코드 스타일

### TypeScript

- strict 모드 사용
- 명시적 타입 정의
- JSDoc 주석 권장

### 포매팅

프로젝트는 Prettier와 ESLint를 사용합니다:

```bash
npm run lint        # 린트 체크
npm run format      # 자동 포매팅
```

### 네이밍 컨벤션

- 파일: kebab-case (`daily-report.ts`)
- 함수/변수: camelCase (`formatCurrency`)
- 타입/인터페이스: PascalCase (`DailyReport`)
- 상수: UPPER_SNAKE_CASE (`DEFAULT_LOCALE`)

## 테스트

```bash
npm test           # 테스트 실행
npm run test:watch # 변경 감지 테스트
```

새 기능을 추가할 때는 관련 테스트도 함께 작성해주세요.

## 문서

- README.md 업데이트 (새 기능/옵션 추가시)
- CHANGELOG.md 항목 추가
- JSDoc 주석 작성

## 이슈 리포팅

버그나 기능 요청이 있으시면 [GitHub Issues](https://github.com/junetapa-juncheol/ccusage/issues)에 등록해주세요.

### 버그 리포트

다음 정보를 포함해주세요:
- OS 및 Node.js 버전
- ccusage 버전
- 재현 단계
- 예상 결과 vs 실제 결과
- 오류 메시지 (있는 경우)

### 기능 요청

다음 내용을 포함해주세요:
- 기능 설명
- 사용 사례
- 예상 API/CLI 인터페이스

## 릴리스 프로세스

1. CHANGELOG.md 업데이트
2. package.json 버전 업데이트
3. 태그 생성 및 릴리스

## 코드 리뷰

모든 PR은 코드 리뷰를 거칩니다:

- 코드 품질
- 테스트 커버리지
- 문서화
- 성능 고려사항

## 커뮤니티

- 친절하고 존중하는 태도
- 건설적인 피드백
- 한국어/영어 모두 환영

## 질문이나 도움이 필요하면

- GitHub Discussions 이용
- Issues에서 질문 태그 사용
- 메인테이너에게 직접 연락

---

프로젝트에 기여해주셔서 다시 한번 감사합니다! 🚀