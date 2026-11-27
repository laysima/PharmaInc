"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

const Chatbot = dynamic(() => import("./Chatbot"), {
  ssr: false,
  loading: () => null,
});

export default function ChatbotLauncher({
  floating = false,
  className = "",
  children = "Ask the health assistant",
}: {
  floating?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  // Bumped on every click: remounting the drawer re-opens it after it was closed.
  const [openCount, setOpenCount] = useState(0);
  const open = () => setOpenCount((c) => c + 1);

  return (
    <>
      {floating ? (
        <button
          aria-label="Open health assistant"
          onClick={open}
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-2xl text-white shadow-float transition-transform duration-150 ease-out active:scale-[0.95]"
        >
          <HiOutlineChatBubbleLeftRight aria-hidden />
        </button>
      ) : (
        <button onClick={open} className={className}>
          {children}
        </button>
      )}

      {openCount > 0 && <Chatbot key={openCount} autoOpen showLaunchers={false} />}
    </>
  );
}
