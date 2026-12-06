# Changelog

## 2.0.0

패키지 이름과 의존 라이브러리 스코프가 바뀌는 메이저 릴리스입니다.

### 변경

- 패키지 이름 `create-node-iris-app` → `@delivery-junior/create-node-iris-app`. 실행 명령(bin)은 `create-node-iris-app` 그대로입니다.
  - `npm create @delivery-junior/node-iris-app@latest` / `pnpm create @delivery-junior/node-iris-app` / `yarn create @delivery-junior/node-iris-app`
- 생성되는 프로젝트가 `@delivery-junior/node-iris` (`^1.8.0`, 새 이름의 첫 공개 버전) 를 사용합니다. 이전에는 `latest` 로 고정되지 않은 버전이 들어갔습니다.
- 생성 프로젝트의 `pnpm.onlyBuiltDependencies` 에서 `sharp` 를 뺐습니다 (node-iris 1.8.0 이 더 이상 의존하지 않음).
- 템플릿 README 의 `addContextToSchedule` 사용법을 실제 시그니처 `(scheduleId, context)` 로 고쳤습니다. `BANNED_USERS` 가 node-iris 1.8.0 부터 실제로 적용됨을 적었습니다.
- npm 배포를 Trusted Publishing(OIDC)으로 바꿨습니다 (npm 토큰 사용 안 함, provenance 자동).
- 원본 소스 저장소에 접근할 수 없어, 배포된 1.6.54 의 `dist/index.js` 로부터 TypeScript 소스(`src/index.ts`)를 복원했습니다. 동작은 1.6.54 와 같고 아래 항목만 추가/수정했습니다.
- Node.js 22.12 이상 필요 (`engines`). CLI 의존성 최신화: chalk 6, commander 15, inquirer 14, ora 10. CLI 런타임에 필요 없던 의존성(이전 node-iris 패키지, `prisma`, `@prisma/client`, `nodemon`)을 제거했습니다.

### 추가

- 비대화형 옵션: `-y/--yes`, `-d/--description`, `-a/--author`, `-p/--package-manager`, `--no-install`. 명령줄로 준 값은 다시 묻지 않습니다.
- `pnpm create` / `yarn create` 로 실행하면 해당 패키지 매니저를 기본값으로 선택합니다.
- 생성 프로젝트에 `.gitignore` 추가 (`.env`, `dist/`, Prisma 생성물 제외).
- 프로젝트 이름/템플릿 이름을 인자로 받을 때도 검증합니다.
- `--version` 이 실제 패키지 버전을 출력합니다 (이전에는 항상 `1.0.0`).

### 수정

- 템플릿 `README.md` 의 `{{PROJECT_NAME}}` 등 플레이스홀더가 치환되지 않던 문제.
- `new-delete-member`: 템플릿에 포함돼 있던 Prisma 생성물(`src/generated/prisma`, 약 21MB, linux 전용 엔진 바이너리 포함)을 제거하고 `postinstall` 에서 `prisma generate` 를 실행합니다. 출력 위치를 `generated/prisma` 로 옮겨 `tsc` 빌드 결과(`dist/`)에서도 클라이언트를 찾도록 했습니다.
- `simple`: 존재하지 않게 된 내부 경로(`node-iris/dist/services/BatchScheduler`) import 를 공개 API 기반 타입으로 교체, node-iris 1.7 의 `bigint` ID 타입에 맞게 수정.
- `.env.example` 의 예시 ID/키 값을 빈 값으로 변경.
- 의존성 설치 시 `process.chdir` 대신 `cwd` 옵션 사용.

## 1.6.54 및 이전

`create-node-iris-app` (비스코프)으로 배포된 이전 버전. 소스 이력은 남아 있지 않습니다.
