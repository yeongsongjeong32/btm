import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BTM 빌딩 | 도심의 새로운 공간",
  description: "일상과 비즈니스가 자연스럽게 만나는 BTM 빌딩을 소개합니다.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
