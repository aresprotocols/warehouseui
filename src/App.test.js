import { render, screen } from "@testing-library/react";
import App from "./App";

// 冒烟测试：确认 App 能挂载并渲染出基础框架（原 CRA 模板断言 "learn react"，
// 与本项目实际页面无关，长期失败会掩盖真实回归）
test("renders app shell", () => {
  render(<App />);
  expect(screen.getAllByText(/Ares Protocol/i).length).toBeGreaterThan(0);
});
