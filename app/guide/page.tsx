import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "사용법 안내 | todo",
  description: "할 일 앱의 기능과 사용 방법을 안내합니다.",
}

const STEPS: { title: string; body: string }[] = [
  {
    title: "할 일 추가",
    body: "상단 입력창에 내용을 적고 Enter를 누르면 목록에 추가됩니다. 공백만 입력하면 추가되지 않습니다.",
  },
  {
    title: "완료 표시",
    body: "항목 왼쪽의 체크박스를 누르면 완료로 바뀌고 취소선이 그어집니다. 다시 누르면 진행중으로 돌아갑니다.",
  },
  {
    title: "내용 수정",
    body: "항목 글자를 더블클릭하면 수정 입력창으로 바뀝니다. Enter 또는 입력창 밖을 클릭하면 저장되고, Esc를 누르면 취소됩니다. 빈 값으로 저장하면 원래 내용이 유지됩니다.",
  },
  {
    title: "삭제",
    body: "항목 오른쪽의 휴지통 버튼을 누르면 해당 할 일이 삭제됩니다.",
  },
  {
    title: "필터로 보기",
    body: "전체 · 진행중 · 완료 탭으로 보고 싶은 항목만 골라 볼 수 있습니다. 새 할 일을 추가하면 자동으로 전체 보기로 돌아갑니다.",
  },
  {
    title: "완료한 일 지우기",
    body: "완료된 항목이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타나며, 누르면 완료된 항목을 한꺼번에 삭제합니다.",
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        할 일로 돌아가기
      </Link>
      <h1 className="text-3xl font-bold tracking-tight">사용법 안내</h1>
      <ol className="flex flex-col gap-5">
        {STEPS.map(({ title, body }, i) => (
          <li key={title} className="flex gap-3">
            <span
              aria-hidden
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground"
            >
              {i + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted-foreground">
        할 일은 사용 중인 브라우저에만 저장되므로, 다른 브라우저나 기기에서는
        보이지 않습니다.
      </p>
    </main>
  )
}
