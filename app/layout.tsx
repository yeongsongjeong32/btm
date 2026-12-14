import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "온결빌딩 | 공간에 온기를 더하다",
  description: "일상과 비즈니스가 자연스럽게 만나는 온결빌딩을 소개합니다.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
