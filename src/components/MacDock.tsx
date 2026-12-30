import type { ReactNode } from "react";
import { SiteImage } from "@/components/SiteImage";

type DockApp = {
  name: string;
  icon: ReactNode;
  hideOnMobile?: boolean;
  hideInCompact?: boolean;
};

function Squircle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`dock-icon inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-[8px] shadow-[0_1px_1px_rgba(0,0,0,0.12)] md:h-10 md:w-10 md:rounded-[11px] ${className}`}
    >
      {children}
    </span>
  );
}

function FinderIcon() {
  return (
    <Squircle className="bg-[#3d8bfd]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <rect width="20" height="40" fill="#4ea2ff" />
        <rect x="20" width="20" height="40" fill="#f4f7fb" />
        <circle cx="13" cy="16" r="2.2" fill="#1d3f73" />
        <circle cx="27" cy="16" r="2.2" fill="#1d3f73" />
        <path d="M12 25c3 3 13 3 16 0" stroke="#1d3f73" strokeWidth="2" fill="none" />
      </svg>
    </Squircle>
  );
}

function SafariIcon() {
  return (
    <Squircle className="bg-[#1d9bf0]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <circle cx="20" cy="20" r="13" fill="#f7fbff" />
        <circle cx="20" cy="20" r="11" fill="#2aa7ff" />
        <path d="M20 9v3M20 28v3M9 20h3M28 20h3" stroke="#f7fbff" strokeWidth="1.6" />
        <path d="M20 20 26 13 22 22Z" fill="#ff4d4f" />
        <path d="M20 20 14 27 18 18Z" fill="#f7fbff" />
      </svg>
    </Squircle>
  );
}

function MessagesIcon() {
  return (
    <Squircle className="bg-[#34c759]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <path
          d="M10 14c0-3 3-5 10-5s10 2 10 5-3 6-10 6c-1.4 0-2.7-.2-3.8-.5L11 23l1.4-3.2C11 18.6 10 16.5 10 14Z"
          fill="#fff"
        />
      </svg>
    </Squircle>
  );
}

function MailIcon() {
  return (
    <Squircle className="bg-[#3aa0ff]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <rect x="8" y="12" width="24" height="16" rx="2.5" fill="#fff" />
        <path d="M8 14.5 20 23 32 14.5" stroke="#3aa0ff" strokeWidth="2" fill="none" />
      </svg>
    </Squircle>
  );
}

function PhotosIcon() {
  return (
    <Squircle className="bg-white">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <circle cx="20" cy="14" r="5" fill="#ffcc00" />
        <circle cx="26" cy="18" r="5" fill="#ff9500" />
        <circle cx="25" cy="25" r="5" fill="#ff3b30" />
        <circle cx="15" cy="25" r="5" fill="#af52de" />
        <circle cx="14" cy="18" r="5" fill="#5ac8fa" />
        <circle cx="20" cy="21" r="3.2" fill="#fff" />
      </svg>
    </Squircle>
  );
}

function MusicIcon() {
  return (
    <Squircle className="bg-[#fc3c44]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <path d="M17 27V13l12-2v14" stroke="#fff" strokeWidth="2.4" fill="none" />
        <circle cx="14.5" cy="27.5" r="3.2" fill="#fff" />
        <circle cx="26.5" cy="25.5" r="3.2" fill="#fff" />
      </svg>
    </Squircle>
  );
}

function CalendarIcon() {
  return (
    <Squircle className="bg-white">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <rect width="40" height="12" fill="#ff3b30" />
        <text
          x="20"
          y="28"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#1d1d1f"
        >
          30
        </text>
      </svg>
    </Squircle>
  );
}

function NotesIcon() {
  return (
    <Squircle className="bg-[#ffe08a]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <rect width="40" height="10" fill="#f5c84c" />
        <path d="M10 18h20M10 23h20M10 28h14" stroke="#c9a227" strokeWidth="1.8" />
      </svg>
    </Squircle>
  );
}

function FaceTimeIcon() {
  return (
    <Squircle className="bg-[#34c759]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <rect x="8" y="13" width="16" height="14" rx="3" fill="#fff" />
        <path d="M24 17.5 32 13v14l-8-4.5Z" fill="#fff" />
      </svg>
    </Squircle>
  );
}

function SettingsIcon() {
  return (
    <Squircle className="bg-[#8e8e93]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <circle cx="20" cy="20" r="8" fill="none" stroke="#f2f2f7" strokeWidth="3" />
        <circle cx="20" cy="20" r="3" fill="#f2f2f7" />
        <path
          d="M20 8v3M20 29v3M8 20h3M29 20h3M11.5 11.5l2.2 2.2M26.3 26.3l2.2 2.2M11.5 28.5l2.2-2.2M26.3 13.7l2.2-2.2"
          stroke="#f2f2f7"
          strokeWidth="2.2"
        />
      </svg>
    </Squircle>
  );
}

function AppStoreIcon() {
  return (
    <Squircle className="bg-[#0a84ff]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <path d="M20 9 29 28H11Z" fill="none" stroke="#fff" strokeWidth="2.4" />
        <path d="M14 23h12" stroke="#fff" strokeWidth="2.4" />
      </svg>
    </Squircle>
  );
}

function LilPalIcon() {
  return (
    <Squircle>
      <SiteImage
        src="/icons/icon_128.png"
        alt=""
        width={40}
        height={40}
        className="h-full w-full"
      />
    </Squircle>
  );
}

function TrashIcon() {
  return (
    <Squircle className="bg-[#d8d4cc]">
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <path d="M14 14h12l-1.2 16H15.2Z" fill="#8e8e93" />
        <path d="M12 14h16M17 11h6" stroke="#636366" strokeWidth="2" />
      </svg>
    </Squircle>
  );
}

const APPS: DockApp[] = [
  { name: "Finder", icon: <FinderIcon /> },
  { name: "Safari", icon: <SafariIcon /> },
  { name: "Messages", icon: <MessagesIcon /> },
  { name: "Mail", icon: <MailIcon /> },
  { name: "Photos", icon: <PhotosIcon /> },
  { name: "Music", icon: <MusicIcon />, hideOnMobile: true, hideInCompact: true },
  { name: "Calendar", icon: <CalendarIcon /> },
  { name: "Notes", icon: <NotesIcon />, hideOnMobile: true, hideInCompact: true },
  { name: "FaceTime", icon: <FaceTimeIcon />, hideOnMobile: true, hideInCompact: true },
  { name: "LilPal", icon: <LilPalIcon /> },
  { name: "App Store", icon: <AppStoreIcon />, hideOnMobile: true, hideInCompact: true },
  { name: "System Settings", icon: <SettingsIcon /> },
];

export function DockBar({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`mac-dock rounded-[18px] border border-white/55 bg-white/70 px-2 py-1.5 shadow-[0_8px_18px_rgba(37,34,31,0.12)] md:rounded-[20px] md:px-3 md:py-2 ${
        compact ? "mac-dock-compact" : ""
      } ${className}`}
    >
      {APPS.map((app) => (
        <span
          key={app.name}
          title={app.name}
          className={`flex flex-col items-center justify-end gap-0.5 ${
            app.hideOnMobile ? "max-md:hidden" : ""
          } ${compact && app.hideInCompact ? "hidden" : ""}`}
        >
          {app.icon}
          <span
            className={`h-1 w-1 rounded-full ${
              app.name === "Finder" || app.name === "Safari" ? "bg-[#3b3632]/70" : "bg-transparent"
            }`}
            aria-hidden="true"
          />
        </span>
      ))}
      <span className="flex items-center justify-center pb-1.5" aria-hidden="true">
        <span className="h-7 w-px bg-[#8e8e93]/45 md:h-10" />
      </span>
      <span title="Trash" className="flex flex-col items-center justify-end gap-0.5">
        <TrashIcon />
        <span className="h-1 w-1 rounded-full bg-transparent" aria-hidden="true" />
      </span>
    </div>
  );
}

export function MacDock() {
  return (
    <div className="absolute inset-x-2 bottom-2 md:inset-x-3 md:bottom-2.5">
      <DockBar />
    </div>
  );
}
