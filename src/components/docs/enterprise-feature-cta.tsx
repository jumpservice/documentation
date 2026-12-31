import React from "react";
import { clsx as cn } from "clsx";
import { ArrowRight, Crown } from "lucide-react";

interface EnterpriseFeatureCtaProps {
  feature: string;
  description?: string;
  trialHref?: string;
  pricingHref?: string;
  contactHref?: string;
}

const linkBase =
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap text-sm font-bold !no-underline hover:!no-underline";

const EnterpriseFeatureCta: React.FC<EnterpriseFeatureCtaProps> = ({
  feature,
  description,
  trialHref = "https://www.jumpserver.com/free-trial",
  pricingHref = "https://www.jumpserver.com/pricing",
  contactHref = "https://www.jumpserver.com/contact",
}) => {
  return (
    <div
      className={cn(
        "jms-card-accent enterprise-feature-cta not-prose my-6 overflow-hidden rounded-[12px]",
        "border border-hairline bg-canvas shadow-elev-1 dark:border-white/10 dark:bg-teal-deep",
      )}
    >
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-hairline bg-primary-soft text-primary-deep dark:border-white/10 dark:bg-brand-light/10 dark:text-brand-light">
            <Crown className="h-5 w-5" strokeWidth={2} />
          </div>

          <div className="min-w-0">
            <span className="mb-3 inline-block rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-xs font-bold text-primary-deep dark:border-white/10 dark:bg-white/5 dark:text-brand-light">
              Enterprise Edition
            </span>
            <div className="space-y-1.5">
              <p className="!m-0 text-base font-bold leading-snug text-ink dark:text-white">
                {feature}
              </p>
              <p className="!m-0 text-sm leading-[1.7] text-slate dark:text-white/70">
                Requires JumpServer Enterprise Edition.
                {description && <> {description}</>}
              </p>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <a
            href={trialHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(linkBase, "jms-btn jms-btn-primary")}
          >
            Start 14-day trial
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={pricingHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(linkBase, "jms-btn jms-btn-secondary")}
          >
            View pricing
          </a>
          <a
            href={contactHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-primary-deep underline-offset-4 hover:underline dark:text-brand-light"
          >
            Contact sales
          </a>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseFeatureCta;
