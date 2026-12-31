import React from "react";
import Icon from "./icons";

const ApplyTrialLicense = ({ showBorder = true }) => {
  return (
    <div
      className={`jms-card-accent my-5 flex flex-col gap-4 overflow-hidden bg-canvas px-5 py-4 shadow-elev-1 dark:bg-teal-deep sm:flex-row sm:items-center sm:justify-between ${
        showBorder
          ? "rounded-[12px] border border-hairline dark:border-white/10"
          : ""
      }`}
    >
      <div className="flex min-w-0 items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-hairline bg-primary-soft text-primary-deep dark:border-white/10 dark:bg-brand-light/10 dark:text-brand-light">
          <Icon name="xpack" />
        </span>
        <div className="text-sm leading-[1.7] text-slate dark:text-white/75">
          <p className="!m-0 text-[15px] font-bold text-ink dark:text-white">
            Try JumpServer Enterprise Edition free for 14 days
          </p>
          <p className="!m-0">
            No credit card required. Includes custom RBAC, enterprise SSO,
            multi-tenancy, and SLA-backed support.
          </p>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        <a
          className="jms-btn jms-btn-primary"
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.jumpserver.com/free-trial"
        >
          Request free trial
        </a>
        <a
          className="jms-btn jms-btn-secondary"
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.jumpserver.com/contact"
        >
          Contact sales
        </a>
      </div>
    </div>
  );
};

export default ApplyTrialLicense;
