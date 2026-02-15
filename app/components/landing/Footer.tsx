import React from "react";

function Footer() {
  return (
    <footer className="md:hidden fixed bottom-0 left-0 right-0 flex gap-2 border-t border-[#e6f4ed] bg-white px-4 pb-6 pt-2">
      {[
        { icon: "home", label: "Home", active: true },
        { icon: "account_balance_wallet", label: "M-PESA" },
        { icon: "grid_view", label: "Services" },
        { icon: "explore", label: "Discover" },
        { icon: "person", label: "Account" },
      ].map((item, index) => (
        <a
          key={index}
          href="#"
          className={`flex flex-1 flex-col items-center justify-end gap-1 ${
            item.active ? "text-primary" : "text-[#45a171]"
          }`}
        >
          <span
            className="material-symbols-outlined"
            style={
              item.active ? { fontVariationSettings: "'FILL' 1" } : undefined
            }
          >
            {item.icon}
          </span>
          <p className="text-xs font-medium tracking-[0.015em]">{item.label}</p>
        </a>
      ))}
    </footer>
  );
}

export default Footer;
