"use client";

import { useRouter } from "next/navigation";

interface HeaderProps {
  title: string;
  showBack?: boolean;
}

export default function Header({ title, showBack }: HeaderProps) {
  const router = useRouter();

  return (
    <div className="flex items-center bg-primary p-4 justify-between sticky top-0 z-10 shadow-sm">
      <div
        className="text-white flex size-12 items-center cursor-pointer"
        onClick={() => showBack && router.back()}
      >
        {showBack && (
          <span className="material-symbols-outlined text-[24px]">
            arrow_back
          </span>
        )}
      </div>

      <h2 className="text-white text-lg font-bold flex-1 text-center">
        {title}
      </h2>

      <div className="flex w-12 justify-end">
        <span className="material-symbols-outlined text-white text-[24px]">
          help
        </span>
      </div>
    </div>
  );
}
