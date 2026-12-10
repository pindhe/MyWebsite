"use client";

import { useState } from "react";
import { Plus, Github, Mail, MessageCircle, Linkedin } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const links = [
  { icon: Github, href: siteConfig.github, label: "GitHub" },
  { icon: MessageCircle, href: siteConfig.whatsapp, label: "WhatsApp" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/mr-nour-h-nour-437b9144a/",
    label: "LinkedIn",
  },
  { icon: Mail, href: `mailto:${siteConfig.email}`, label: "Email" },
];

export function SocialFab() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fab-dock fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2.5 transition-[bottom] duration-200">
      {open &&
        links.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            target={link.label === "Email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            style={{ animationDelay: `${i * 35}ms` }}
            className="fab-link fab-link-open"
            aria-label={link.label}
            onClick={() => setOpen(false)}
          >
            <link.icon className="h-4 w-4" />
          </a>
        ))}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fab-btn"
        aria-label={open ? "Close menu" : "Open social links"}
        aria-expanded={open}
      >
        <Plus
          className={cn("h-6 w-6 transition-transform duration-150", open && "fab-icon-open")}
          strokeWidth={2.5}
        />
      </button>
    </div>
  );
}
