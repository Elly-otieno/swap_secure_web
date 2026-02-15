import React from "react";

function Header() {
  return (
    <div>
      <div className="sticky top-0 z-10 flex items-center bg-primary p-4 pb-4 justify-between text-white shadow-md">
        <div className="flex size-12 shrink-0 items-center cursor-pointer">
          <span
            className="material-symbols-outlined text-white"
            style={{ fontSize: 24 }}
          >
            menu
          </span>
        </div>

        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1">
          Home
        </h2>

        <div className="flex w-12 items-center justify-end">
          <button className="flex max-w-120 cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-white/20 text-white p-0">
            <span
              className="material-symbols-outlined text-white"
              style={{ fontSize: 24 }}
            >
              notifications
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;
