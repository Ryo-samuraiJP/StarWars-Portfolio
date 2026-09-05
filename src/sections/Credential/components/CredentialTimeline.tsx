import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import {
  CredentialCategory,
  credentialsData,
  iconMap,
} from "../../../data/credentialsData";
import { FaLocationDot } from "react-icons/fa6";
import { useTranslation } from "react-i18next";

const CredentialTimeline = ({ category }: { category: CredentialCategory }) => {
  const { t } = useTranslation();
  const credentials = credentialsData.filter(
    (credential) => credential.category === category
  );

  return (
    <div id={`${category}-timeline`} className="credential-timeline">
      <VerticalTimeline layout="2-columns">
        {credentials.map((credential) => (
          <VerticalTimelineElement
            key={credential.id}
            className="credential-timeline-dot vertical-timeline-element--work text-left"
            contentStyle={{
              background:
                "linear-gradient(180deg, var(--color-card-accent-80), var(--color-card-accent-fade))",
              color: "var(--color-slate-300)",
            }}
            contentArrowStyle={{
              borderRight: "0.75rem solid var(--color-card-accent-65)",
            }}
            date={t(`credentials.items.${credential.id}.date`)}
            icon={<span aria-hidden="true" />}
            iconStyle={{
              background: "var(--color-white-solid)",
              boxShadow: "none",
            }}
          >
            <div className="vertical-timeline-element-title text-base font-bold text-slate-100 md:text-lg">
              {t(`credentials.items.${credential.id}.title`)}
            </div>
            <div className="mt-1 flex flex-col gap-1 text-sm italic md:text-base">
              <div className="vertical-timeline-element-subtitle">
                {t(`credentials.items.${credential.id}.organization`)}
              </div>
              <div className="flex flex-row items-center gap-1.5 text-slate-400">
                <FaLocationDot className="shrink-0" aria-hidden="true" />
                <span>{t(`credentials.items.${credential.id}.location`)}</span>
              </div>
            </div>
            <div className="vertical-timeline-element-title py-4 text-sm">
              {t(`credentials.items.${credential.id}.description`)
                .split("\n")
                .map((paragraph, index) => (
                  <div key={index} className="mb-2">
                    {paragraph}
                  </div>
                ))}
            </div>
            {credential.skills && credential.skills.length > 0 && (
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                <span className="shrink-0 text-sm md:font-medium">
                  {t("credentials.skills")}
                </span>
                <div className="flex flex-wrap gap-2">
                  {credential.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-card-accent-50)] px-2.5 py-1 text-xs text-slate-300"
                    >
                      {iconMap[skill] &&
                        React.createElement(iconMap[skill], {
                          className: "shrink-0 text-sm",
                          "aria-hidden": true,
                        })}
                      <span>{t(`technologies.${skill}`)}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>
    </div>
  );
};

export default CredentialTimeline;
