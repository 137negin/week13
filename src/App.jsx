import React, { useState } from "react";
import Tabs from "./components/Tabs";
import "./App.css";

// محتواهای lazy اولیه
function TabContent1() {
  return (
    <p>
      به تب <b>خانه</b> خوش آمدید! این بخش اطلاعات اصلی را نمایش می‌دهد.
    </p>
  );
}
function TabContent2() {
  return (
    <p>
      این بخش اطلاعات عمومی را شامل می‌شود. راهنما و توضیحات اینجا قرار می‌گیرد.
    </p>
  );
}
function TabContent3() {
  return <p>در تب تنظیمات می‌توانید گزینه‌های مدنظر خود را تغییر دهید.</p>;
}

const initialTabs = [
  {
    id: "tab1",
    title: "خانه",
    icon: "🏠",
    lazyContent: () => Promise.resolve(<TabContent1 />),
  },
  {
    id: "tab2",
    title: "اطلاعات",
    icon: "ℹ️",
    lazyContent: () => Promise.resolve(<TabContent2 />),
  },
  {
    id: "tab3",
    title: "تنظیمات",
    icon: "⚙️",
    lazyContent: () => Promise.resolve(<TabContent3 />),
  },
];

export default function App() {
  // بیشترین تعداد تب ایجادشده تا الان (عرض باکس فقط با افزودن تب بزرگ‌تر می‌شود)
  const [maxTabCount, setMaxTabCount] = useState(initialTabs.length);
  const [tabCount, setTabCount] = useState(initialTabs.length);

  const handleTabCountUpdate = (count) => {
    setTabCount(count);
    if (count > maxTabCount) setMaxTabCount(count);
    // با حذف تب، عرض باکس کوچک نمی‌شود!
  };

  // عرض باکس بر اساس بیشترین تعداد تب (عرض پایه: 480px، هر تب اضافه: 120px، حداکثر: 800px)
  const base = 480;
  const perTab = 120;
  const maxWidth = 800;
  const dynamicWidth = Math.min(base + (maxTabCount - 3) * perTab, maxWidth);

  return (
    <div
      className="app-container"
      style={{
        width: `${dynamicWidth}px`,
        minWidth: "320px",
        maxWidth: "98vw",
      }}
    >
      <h1>نمونه تب پیشرفته با React</h1>
      <Tabs
        initialTabs={initialTabs}
        onTabCountUpdate={handleTabCountUpdate}
        maxTabs={6}
      />
    </div>
  );
}
