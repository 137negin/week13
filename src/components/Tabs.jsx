import React, { useState, useEffect } from "react";
import TabList from "./TabList";
import TabPanel from "./TabPanel";

const TABS_STORAGE_KEY = "activeTabId";

export default function Tabs({ initialTabs, onTabCountUpdate, maxTabs = 6 }) {
  const [tabs, setTabs] = useState(initialTabs);
  const validTabIds = tabs.map((tab) => tab.id);

  useEffect(() => {
    onTabCountUpdate?.(tabs.length);
  }, [tabs.length, onTabCountUpdate]);

  const getInitialTab = () => {
    const saved = localStorage.getItem(TABS_STORAGE_KEY);
    if (saved && validTabIds.includes(saved)) return saved;
    return tabs[0]?.id;
  };

  const [activeTabId, setActiveTabId] = useState(getInitialTab);

  useEffect(() => {
    localStorage.setItem(TABS_STORAGE_KEY, activeTabId);
  }, [activeTabId]);

  const handleAddTab = (title, icon) => {
    if (tabs.length >= maxTabs) return;
    const id = "tab" + Math.random().toString(36).slice(2, 8);
    setTabs((prev) => [
      ...prev,
      {
        id,
        title,
        icon,
        lazyContent: () => Promise.resolve(<div>محتوای تب جدید ({title})</div>),
      },
    ]);
    setActiveTabId(id);
  };

  const handleRemoveTab = (id) => {
    let idx = tabs.findIndex((tab) => tab.id === id);
    const newTabs = tabs.filter((tab) => tab.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      setActiveTabId(newTabs[idx] ? newTabs[idx].id : newTabs[0]?.id);
    }
  };

  return (
    <div>
      <form
        className="add-tab-form"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.target;
          const title = form.title.value.trim();
          const icon = form.icon.value.trim();
          if (title && tabs.length < maxTabs) {
            handleAddTab(title, icon);
            form.reset();
          }
        }}
      >
        <input
          name="title"
          type="text"
          placeholder="عنوان تب جدید..."
          required
        />
        <input name="icon" type="text" placeholder="آیکون (مثلاً 💡)" />
        <button type="submit" disabled={tabs.length >= maxTabs}>
          افزودن تب
        </button>
      </form>

      <TabList
        tabs={tabs}
        activeTabId={activeTabId}
        onTabChange={setActiveTabId}
        onRemoveTab={handleRemoveTab}
      />
      <TabPanel tabs={tabs} activeTabId={activeTabId} />
    </div>
  );
}
