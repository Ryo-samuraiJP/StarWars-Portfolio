import React, { useState, useRef, useEffect } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { credentialsData, iconMap } from "../../../data/credentialsData";
import { FaPlus } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";
import ShiningButton from "../../TechBlog/components/ShiningButton";
import { useTranslation } from "react-i18next";

const CredentialTimeline = () => {
  const { t } = useTranslation();
  const [credential, setCredential] = useState(credentialsData.slice(-4)); // the last four of credentials that are loaded initially
  const [, setHasMore] = useState(true); // to check if there are more credentials to load
  const [isExpanded, setIsExpanded] = useState(false); // to check if the credentials are expanded
  const loadMoreRef = useRef<HTMLButtonElement>(null); // to reference for the Plus icon ("Load more" button)
  const [loadMorePosition, setLoadMorePosition] = useState<number | null>(null); // to store the position of the "Load more" button

  const toggleCredential = () => {
    if (isExpanded) {
      setCredential(credentialsData.slice(-4)); // Reset to the last four credentials
      setHasMore(true);
      if (loadMorePosition !== null) {
        window.scrollTo({ top: loadMorePosition, behavior: "auto" }); // Set the scroll position to the stored position without scrolling
      }
    } else {
      setLoadMorePosition(window.scrollY); // Store the current scroll position
      setCredential(credentialsData); // Load all credential
      setHasMore(false); // No more credential to load
    }
    setIsExpanded(!isExpanded);
  };

  useEffect(() => {
    if (!isExpanded && loadMorePosition !== null) {
      window.scrollTo({ top: loadMorePosition, behavior: "auto" }); // Set the scroll position to the stored position without scrolling
    }
  }, [isExpanded, loadMorePosition]);

  return (
    <>
      <div id="credential-timeline">
        <VerticalTimeline layout={"2-columns"}>
        {/* Loop through the credentialsData array and display each credential as a VerticalTimelineElement */}
        {[...credential].reverse().map((credential, index) => (
          <VerticalTimelineElement
            key={index}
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
            <div className="vertical-timeline-element-title text-base md:text-lg text-slate-100 font-bold">
              {t(`credentials.items.${credential.id}.title`)}
            </div>
            <div className="flex flex-col md:flex-row md:gap-5 text-sm md:text-base italic">
              <div className="vertical-timeline-element-subtitle">
                {t(`credentials.items.${credential.id}.organization`)}
              </div>
              {t(`credentials.items.${credential.id}.location`, { defaultValue: "" }) && (
                <div className="flex flex-row items-center gap-1">
                  <div>
                    <FaLocationDot />
                  </div>
                  <div>{t(`credentials.items.${credential.id}.location`)}</div>
                </div>
              )}
            </div>
            <div className="vertical-timeline-element-title text-sm py-3">
              {t(`credentials.items.${credential.id}.description`, { defaultValue: "" }) &&
                t(`credentials.items.${credential.id}.description`).split("\n").map((bulletPnt, i) => (
                  // Display each bullet point in a separate div for proper line breaks
                  <div key={i} className="mb-2">
                    {bulletPnt}
                  </div>
                ))}
            </div>
            <div className="grid md:grid-cols-2">
              {credential.skills && credential.skills.length > 0 && (
                <div className="flex items-center">
                  <span className="text-sm md:font-medium">{t("credentials.skills")}</span>
                  {/* Display skill icons with horizontal scrolling on small screens */}
                  <div
                    className="flex flex-row gap-x-1.5 ml-2 scrollbarX
                      overflow-x-auto sm:overflow-visible w-[45%] sm:w-full"
                  >
                    {credential.skills.map((skill, i) => (
                      <span key={i} className="text-xl">
                        {iconMap[skill] && React.createElement(iconMap[skill])}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex left-0 justify-end mt-3 sm:-mt-7 md:-mt-3">
                {credential.link && (
                  <a
                    href={credential.link}
                    target="_blank"
                    className="text-xs sm:text-sm md:text-base"
                  >
                    <ShiningButton text={t("credentials.seeCertification")} />
                  </a>
                )}
              </div>
            </div>
          </VerticalTimelineElement>
        ))}
        </VerticalTimeline>
      </div>
      <button
        type="button"
        onClick={toggleCredential}
        ref={loadMoreRef}
        className="mx-auto mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--color-navigation-border)] bg-transparent px-5 py-2 text-sm font-semibold text-[var(--color-timeline-control)] shadow-none transition-colors hover:border-[var(--color-navigation-accent)] hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        {isExpanded ? <IoMdClose aria-hidden="true" /> : <FaPlus aria-hidden="true" />}
        <span>{t(isExpanded ? "credentials.close" : "credentials.loadMore")}</span>
      </button>
    </>
  );
};

export default CredentialTimeline;
