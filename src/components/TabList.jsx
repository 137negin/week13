import React, { useRef } from "react";

export default function TabList({
  tabs,
  activeTabId,
  onTabChange,
  onRemoveTab,
}) {
  const tabRefs = useRef([]);

  // جهت‌نماها
  const handleKeyDown = (e, idx) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      let newIdx = (idx + 1) % tabs.length;
      tabRefs.current[newIdx]?.focus();
      onTabChange(tabs[newIdx].id);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      let newIdx = (idx - 1 + tabs.length) % tabs.length;
      tabRefs.current[newIdx]?.focus();
      onTabChange(tabs[newIdx].id);
    }
    if (e.key === "Delete" && onRemoveTab) {
      onRemoveTab(tabs[idx].id);
    }
  };

  return (
    <div role="tablist" aria-label="نمونه تب‌ها" className="tablist">
      {tabs.map((tab, idx) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTabId === tab.id}
          aria-controls={`panel-${tab.id}`}
          tabIndex={activeTabId === tab.id ? 0 : -1}
          className={`tab${activeTabId === tab.id ? " tab--active" : ""}`}
          onClick={() => onTabChange(tab.id)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          ref={(el) => (tabRefs.current[idx] = el)}
          id={`tab-${tab.id}`}
        >
          {tab.icon && <span className="tab-icon">{tab.icon}</span>}
          {tab.title}
          {tabs.length > 1 && (
            <button
              className="tab-close"
              title="حذف تب"
              onClick={(e) => {
                e.stopPropagation();
                onRemoveTab(tab.id);
              }}
              tabIndex={-1}
              aria-label={`حذف ${tab.title}`}
            >
              ×
            </button>
          )}
        </button>
      ))}
    </div>
  );
}
