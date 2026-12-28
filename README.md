# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

### 준비물

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org) (Next.js 16 이 요구하는 버전, 20.9 이상)
- [bun](https://bun.sh) — 이 저장소는 bun 으로 의존성을 관리합니다(`bun.lock`). `npm`/`yarn` 은 쓰지 않습니다.

```bash
bun --version   # 1.3.6 이상 (1.4.5 에서 아래 절차 확인)
node --version
```

### 설치와 실행

```bash
git clone https://github.com/sn1987a-fantastic/todo-tutorial.git
cd todo-tutorial
bun install
bun run dev
```

개발 서버는 기본적으로 [http://localhost:3000](http://localhost:3000) 에서 열립니다. 3000 포트가 이미 사용 중이면 `bun run dev -- -p 3001` 처럼 포트를 바꿉니다. 종료는 `Ctrl+C` 입니다.

### 스크립트

```bash
bun run build      # 프로덕션 빌드
bun run start      # 빌드 결과 실행 (먼저 build 필요, 포트 변경: bun run start -- -p 3001)
bun run lint       # ESLint
bun run typecheck  # tsc --noEmit
bun run test       # Vitest 한 번 실행 (감시 모드: bun run test:watch)
bun run format     # Prettier 포맷팅
```

### 문제가 생기면

- 개발 서버가 `Compiling` 에서 멈추거나 응답이 없으면 서버를 끄고 `.next` 폴더를 지운 뒤 다시 실행합니다.
- Windows PowerShell 에서 `npm` 이 실행 정책 때문에 막히는 경우가 있습니다. 이 저장소는 bun 만 쓰므로 영향이 없습니다.

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```
