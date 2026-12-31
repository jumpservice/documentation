import { Link } from "@rspress/core/theme-original";
import { ArrowRight, Crown } from "lucide-react";

const trialUrl = "https://www.jumpserver.com/free-trial";
const contactUrl = "https://www.jumpserver.com/contact";

export default function EnterpriseEditionCta() {
  return (
    <section
      aria-labelledby="enterprise-edition-cta"
      className="jms-card-accent not-prose my-5 overflow-hidden rounded-[12px] border border-hairline bg-canvas shadow-elev-1 dark:border-white/10 dark:bg-teal-deep"
    >
      <div className="flex flex-col gap-4 px-5 py-4 sm:px-6">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-hairline bg-primary-soft text-primary-deep dark:border-white/10 dark:bg-brand-light/10 dark:text-brand-light">
            <Crown className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-1">
            <p
              id="enterprise-edition-cta"
              style={{ margin: 0 }}
              className="text-[15px] font-bold leading-snug text-ink dark:text-white"
            >
              JumpServer Enterprise Edition
            </p>
            <p
              style={{ margin: 0 }}
              className="text-sm leading-[1.7] text-slate dark:text-white/70"
            >
              Custom RBAC, multi-tenant organizations, enterprise SSO, and
              SLA-backed support. 14-day free trial, no credit card required.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:pl-14">
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="jms-btn jms-btn-primary"
          >
            Start 14-day free trial
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="jms-btn jms-btn-secondary"
          >
            Contact sales
          </a>
          <Link
            href="/reference/compare-editions"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
            }}
            className="text-sm font-semibold text-primary-deep underline-offset-4 hover:underline dark:text-brand-light"
          >
            Compare editions
          </Link>
        </div>
      </div>
    </section>
  );
}
