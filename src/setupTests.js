// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";

// react-router v7 的 server-runtime/crypto 在模块顶层 `new TextEncoder()`，
// 而 CRA5 内置的 jsdom 16 未暴露 TextEncoder/TextDecoder 全局对象，
// 会导致测试在 import 阶段就抛 "TextEncoder is not defined"。此处补上 polyfill。
import { TextEncoder, TextDecoder } from "util";

if (typeof global.TextEncoder === "undefined") {
  global.TextEncoder = TextEncoder;
}
if (typeof global.TextDecoder === "undefined") {
  global.TextDecoder = TextDecoder;
}
