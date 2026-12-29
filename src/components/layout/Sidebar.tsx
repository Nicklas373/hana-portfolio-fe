import { ContactModal } from "./Modal";
import { Typography } from "@heroui/react/typography";
import { useState } from "react";
import { useActiveSection } from "../../hooks/ui/activeSection";
import {
  applicationOwnerDescription,
  applicationOwnerName,
  applicationOwnerRole,
} from "../../constants/appConstant";
import { IconLogo } from "../../assets/png";
import { navItems, sidebarNavItems } from "../../constants/menuConstant";

export default function Sidebar() {
  const activeSection = useActiveSection();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <aside className="font-quicksand flex flex-col justify-between py-12 lg:py-16 lg:h-screen lg:sticky lg:top-0">
      <div>
        <div className="flex flex-col gap-4">
          <img
            src={IconLogo}
            width={64}
            height={64}
            alt="Logo"
            className="border rounded-full object-cover"
          />
          <p />
          <Typography
            type="h2"
            className="font-bold text-2xl lg:text-4xl text-white"
          >
            {applicationOwnerName}
          </Typography>
          <Typography
            type="h3"
            className="font-semibold text-lg lg:text-xl text-slate-300/90"
          >
            {applicationOwnerRole}
          </Typography>
          <Typography className="text-md text-slate-300/80 mt-2 max-w-sm leading-relaxed">
            {applicationOwnerDescription}
          </Typography>
        </div>
        <nav className="hidden lg:flex flex-col gap-4 text-sm mt-24">
          {navItems.map((item, index) => (
            <div key={index}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  if (item.id === "contact") {
                    e.preventDefault();
                    setIsOpen(true);
                  }
                }}
                className={`inline-block transition-transform transition-colors duration-300 hover:translate-x-2 hover:text-amber-400 ${
                  activeSection === item.id
                    ? "text-amber-400"
                    : "text-slate-300/90"
                }`}
              >
                {item.name}
              </a>
            </div>
          ))}
        </nav>
      </div>
      <div className="flex flex-row mt-8 lg:mt-0 items-center gap-4 lg:gap-6">
        {sidebarNavItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              key={index}
              href={item.url}
              target={item.target}
              rel={item.rel}
              className="inline-block transition-transform transition-colors duration-300 hover:-translate-y-2 hover:text-amber-400"
            >
              <Icon size={24} />
            </a>
          );
        })}
      </div>
      {isOpen && (
        <ContactModal isOpen={isOpen} onOpenChange={() => setIsOpen(false)} />
      )}
    </aside>
  );
}
