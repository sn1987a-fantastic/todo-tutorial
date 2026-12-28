import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import GuidePage from "@/app/guide/page"
import Page from "@/app/page"

describe("사용법 안내 페이지", () => {
  it("제목과 기능 안내 항목을 보여준다", () => {
    render(<GuidePage />)
    expect(
      screen.getByRole("heading", { level: 1, name: "사용법 안내" })
    ).toBeInTheDocument()
    for (const name of [
      "할 일 추가",
      "완료 표시",
      "내용 수정",
      "삭제",
      "필터로 보기",
      "완료한 일 지우기",
    ]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument()
    }
  })

  it("메인 화면으로 돌아가는 링크가 있다", () => {
    render(<GuidePage />)
    expect(
      screen.getByRole("link", { name: /할 일로 돌아가기/ })
    ).toHaveAttribute("href", "/")
  })

  it("메인 화면에서 사용법 페이지로 이동하는 링크가 있다", () => {
    render(<Page />)
    expect(screen.getByRole("link", { name: "사용법" })).toHaveAttribute(
      "href",
      "/guide"
    )
  })
})
