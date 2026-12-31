import React from "react";
import { clsx as cn } from "clsx";
import {
  Info,
  TriangleAlert,
  MessageSquareWarning,
  Lightbulb,
  CircleX,
  Crown,
  ArrowUpRight,
} from "lucide-react";

interface AlertProps {
  type?: "tip" | "note" | "warning" | "important" | "error" | "xpack";
  children: React.ReactNode;
}

interface TypeConfig {
  title: string;
  icon: React.ElementType;
}

const typeConfig: Record<AlertProps["type"], TypeConfig> = {
  tip: {
    title: "Tip",
    icon: Lightbulb,
  },
  note: {
    title: "Note",
    icon: Info,
  },
  warning: {
    title: "Warning",
    icon: TriangleAlert,
  },
  important: {
    title: "Important",
    icon: MessageSquareWarning,
  },
  error: {
    title: "Error",
    icon: CircleX,
  },
  xpack: {
    title: "Enterprise Edition",
    icon: Crown,
  },
};

const Alert: React.FC<AlertProps> = ({ type = "tip", children }) => {
  const { title, icon: Icon } = typeConfig[type];
  const isXpack = type === "xpack";

  return (
    <div className={cn("jms-alert", isXpack && "jms-alert--xpack")}>
      <div className="jms-alert__head">
        <Icon aria-hidden="true" />
        {isXpack ? (
          <span className="jms-alert__tag">{title}</span>
        ) : (
          <span>{title}</span>
        )}
      </div>
      <div className="jms-alert__body">{children}</div>
      {isXpack && (
        <a
          href="https://www.jumpserver.com/free-trial"
          target="_blank"
          rel="noopener noreferrer"
          className="jms-alert__link"
        >
          Request 14-day free trial
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
};

export default Alert;
