"use client";

import * as React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  if (isLoginPage) {
    return <main className="relative min-h-screen w-full">{children}</main>;
  }

  return (
    <div className="relative min-h-screen w-full selection:bg-champagne/30 selection:text-ink">
      {/* Fixed Full-Viewport Background Photo with 20% Paper Veil */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <Image
          src="/images/command.webp"
          alt="Ventured background canvas"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.92] contrast-[1.05]"
        />
        {/* 20% paper veil */}
        <div className="absolute inset-0 bg-[#FBFAF7]/20 backdrop-blur-[1px]" />
        {/* Ambient navy vignette */}
        <div className="absolute inset-0 bg-[#0A1428]/25" />
      </div>

      {/* Floating Glass Sidebar */}
      <Sidebar />

      {/* Content Area */}
      <div className="relative flex min-h-screen flex-col p-4 pb-24 lg:p-6 lg:pl-[304px]">
        {/* Topbar */}
        <Topbar />

        {/* Main Content Area */}
        <main className="relative z-10 flex-1">{children}</main>
      </div>
    </div>
  );
}
