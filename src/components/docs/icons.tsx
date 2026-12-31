import React from "react";
import * as LucideIcons from "lucide-react";
import * as SvgIcons from "@/icons/lina";

function SvgIcon({ Icon }) {
  return (
    <span>
      <Icon className="pointer-events-none inline-block w-4 select-none pb-1" />
    </span>
  );
}

function generateIconMap() {
  return Object.fromEntries(
    Object.entries(SvgIcons).map(([key, Icon]) => [
      key,
      <SvgIcon key={key} Icon={Icon} />,
    ]),
  );
}

export const iconConfig = {
  greyBan: (
    <LucideIcons.Ban className="inline-block w-4 pb-1 text-steel dark:text-hero-text/70" />
  ),
  greenHook: (
    <LucideIcons.Check className="inline-block w-4 pb-1 text-primary dark:text-brand-light" />
  ),
  application: <LucideIcons.LayoutGrid className="inline-block w-4 pb-1" />,
  riskDetection: (
    <LucideIcons.GaugeCircleIcon className="inline-block w-4 pb-1" />
  ),
  changeSecret: (
    <LucideIcons.LockKeyholeOpen className="inline-block w-4 pb-1" />
  ),
  discover: <LucideIcons.Search className="inline-block w-4 pb-1" />,
  backup: <LucideIcons.Files className="inline-block w-4 pb-1" />,
  push: <LucideIcons.Send className="inline-block w-4 pb-1" />,
  pam: <LucideIcons.LockKeyhole className="inline-block w-4 pb-1" />,
  settings: <LucideIcons.Settings className="inline-block w-4 pb-1" />,
  xpack: (
    <LucideIcons.Crown className="inline-block w-4 select-none pb-1 text-primary-deep dark:text-brand-light" />
  ),
  "xpack-md": (
    <LucideIcons.Crown className="inline-block size-[18px] select-none text-primary-deep dark:text-brand-light" />
  ),
  "xpack-lg": (
    <LucideIcons.Crown className="inline-block select-none text-primary-deep dark:text-brand-light" />
  ),
  help: <LucideIcons.CircleHelp className="inline-block w-4 pb-1" />,
  plus: <LucideIcons.Plus className="inline-block w-4 pb-1" />,
  "square-terminal": (
    <LucideIcons.SquareTerminal className="inline-block w-4 pb-1" />
  ),
  "chevron-down": <LucideIcons.ChevronDown className="inline-block w-4" />,
  link: <LucideIcons.ExternalLink className="mb-2 inline-block w-3" />,
  upload: <LucideIcons.Upload className="mb-1 inline-block w-4" />,
  x: (
    <LucideIcons.X className="inline-block w-5 text-[#c1703c] dark:text-[#e0a070]" />
  ),
  download: <LucideIcons.Download className="inline-block w-4 pb-1" />,
  "send-email": <LucideIcons.Mail className="mb-2 inline-block w-3" />,
  send: <LucideIcons.Send className="mb-2 inline-block w-3" />,
  "link-square": (
    <LucideIcons.SquareArrowOutUpRight className="inline-block w-4" />
  ),
  "...": (
    <LucideIcons.Ellipsis className="inline-block h-4 w-5 border border-primary text-primary dark:border-brand-light dark:text-brand-light" />
  ),
  user: <LucideIcons.UserRound className="inline-block w-4 pb-1" />,
  "*": (
    <LucideIcons.Asterisk className="inline-block w-3 pb-1 text-[#c1703c] dark:text-[#e0a070]" />
  ),
  "arrow-left": <LucideIcons.ArrowLeft className="inline-block w-4 pb-1" />,
  ChevronDownWithBgColor: (
    <LucideIcons.ChevronDown className="inline-block h-5 w-5 bg-primary px-1 text-white dark:bg-brand-light dark:text-teal-deep" />
  ),
  Trash2: <LucideIcons.Trash2 className="inline-block w-4 pb-1" />,
  Ban: <LucideIcons.Ban className="inline-block w-4 pb-1" />,
  CircleCheck: <LucideIcons.CircleCheck className="inline-block w-4 pb-1" />,
  CircleMinus: <LucideIcons.CircleMinus className="inline-block w-4 pb-1" />,
  Check: <LucideIcons.Check className="inline-block w-4 pb-1" />,
  X: (
    <span
      className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[rgba(193,112,60,0.12)] align-middle ring-1 ring-[rgba(193,112,60,0.24)] dark:bg-[rgba(193,112,60,0.18)] dark:ring-[rgba(193,112,60,0.34)]"
      role="img"
      aria-label="Not supported in Community Edition"
    >
      <LucideIcons.X
        className="h-3.5 w-3.5 text-[#c1703c] dark:text-[#e0a070]"
        strokeWidth={3}
        aria-hidden="true"
      />
    </span>
  ),
  LucideMessageCircleQuestion: (
    <LucideIcons.LucideMessageCircleQuestion className="inline-block w-4 pb-1" />
  ),

  // lina svg icons
  ...generateIconMap(),
};

interface IconProps {
  name: "";
}

const Icon: React.FC<IconProps> = ({ name }) => {
  return iconConfig[name];
};

export default Icon;
