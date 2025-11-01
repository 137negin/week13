import React, { useEffect, useState } from "react";

export default function TabPanel({ tabs, activeTabId }) {
  const activeTab = tabs.find((tab) => tab.id === activeTabId);
  const [loadedContent, setLoadedContent] = useState(null);

  useEffect(() => {
    let ignore = false;
    if (activeTab?.lazyContent) {
      activeTab.lazyContent().then((content) => {
        if (!ignore) setLoadedContent(content);
      });
    } else {
      setLoadedContent(activeTab?.content || null);
    }
    return () => {
      ignore = true;
    };
  }, [activeTab]);

  if (!activeTab) return null;

  return (
    <div
      role="tabpanel"
      id={`panel-${activeTab.id}`}
      aria-labelledby={`tab-${activeTab.id}`}
      className="tabpanel"
    >
      <div className="fade-in">{loadedContent}</div>
    </div>
  );
}
