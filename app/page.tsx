"use client";

import { useState } from "react";

const navItems = [
  { label: "Overview", icon: "overview", active: true },
  { label: "Forecast", icon: "chart" },
  { label: "Assistant", icon: "bulb" },
  { label: "Buildings", icon: "building" },
  { label: "Units", icon: "grid" },
  { label: "Bank Feed", icon: "card" },
  { label: "CapEx", icon: "coins" },
  { label: "OpEx", icon: "pie" },
  { label: "Mortgages", icon: "mortgage" },
  { label: "Reports", icon: "doc" },
  { label: "Settings", icon: "gear" },
];

const actionItems = [
  { title: "Renew Desjardins insurance for Canal House", meta: "CapEX • 245 Rideau Street", due: "7/31/2025", alert: "bell" },
  { title: "Review property tax assessment", meta: "OpEx • 100 Main St", due: "8/15/2025", alert: "chat" },
  { title: "Schedule HVAC maintenance", meta: "CapEX • 245 Rideau Street", due: "8/20/2025", alert: "chat" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"Active" | "Past" | "Snoozed">("Active");
  const [checkedIds, setCheckedIds] = useState<Set<number>>(new Set());
  const [spendCategory, setSpendCategory] = useState("Repairs & Maintenance");
  const [spendPeriod, setSpendPeriod] = useState("Last 3 Months");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [addNewOpen, setAddNewOpen] = useState(false);

  const toggleCheck = (id: number) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="flex min-h-screen bg-[#f5f5f5] font-sans text-[#1a1a1a]">
      {/* Left Sidebar */}
      <aside className="flex w-[240px] shrink-0 flex-col border-r border-gray-black bg-[#f3e7d2]">
        <div className="p-4 border-b border-black">
          <div className="text-lg font-bold uppercase tracking-wide text-gray-900">REDPOINT</div>
        </div>
        <nav className="flex-1 space-y-0.5 px-2 py-5">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-gray-200 ${
                item.active ? "bg-[#f6c158] border border-black text-black" : "text-gray-700"
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center">
                {item.icon === "overview" && (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="3" width="18" height="4" rx="1" />
                    <rect x="3" y="10" width="18" height="11" rx="1" />
                  </svg>
                )}
                {item.icon === "chart" && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4v16" />
                  </svg>
                )}
                {item.icon === "bulb" && (
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9v1zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.2 3-3.3 3-5.7 0-3.9-3.1-7-7-7z" />
                  </svg>
                )}
                {item.icon === "building" && (
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v15h20V7L12 2zm0 2.5l7 3.5v11H5v-11l7-3.5z" />
                  </svg>
                )}
                {item.icon === "grid" && (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="3" y="3" width="6" height="6" rx="0.5" />
                    <rect x="15" y="3" width="6" height="6" rx="0.5" />
                    <rect x="3" y="15" width="6" height="6" rx="0.5" />
                    <rect x="15" y="15" width="6" height="6" rx="0.5" />
                  </svg>
                )}
                {item.icon === "card" && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth={2} />
                    <path strokeWidth={2} d="M2 10h20" />
                  </svg>
                )}
                {item.icon === "coins" && (
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                  </svg>
                )}
                {item.icon === "pie" && (
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L11 15v-4h4c0 3.87-2.95 7.1-6.74 7.93zM13 11V5.07c3.61.45 6.48 3.33 6.93 6.93H13z" />
                  </svg>
                )}
                {item.icon === "mortgage" && (
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                  </svg>
                )}
                {item.icon === "doc" && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                )}
                {item.icon === "gear" && (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
              </span>
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Header */}
        <header className="flex py-3 shrink-0 items-center justify-between gap-4 border-b border-black bg-[#faf6ee] px-6">
          <div className="flex min-w-0 flex-1 max-w-md items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-500">
            <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="flex-1 truncate">Q Find anything...</span>
            <span className="rounded bg-gray-200 px-1.5 py-0.5 text-xs font-medium text-gray-600">NN</span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
          <button type="button" className="rounded p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700" aria-label="Search">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button type="button" className="rounded p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700" aria-label="Notifications">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
          <button type="button" className="rounded p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700" aria-label="Help">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <button type="button" className="rounded p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700" aria-label="Profile">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="mx-auto grid max-w-[1400px] gap-6">
            {/* Welcome */}
            <div className="flex justify-between">
              <h1 className="text-4xl font-bold text-[#b76b38]">Good Morning, Michael</h1>
              <button
            type="button"
            onClick={() => setAddNewOpen(!addNewOpen)}
            className="flex items-center gap-2 rounded-lg border border-black bg-[#f3e7d2] px-4 py-1 text-xs font-semibold text-black shadow-sm transition-colors hover:bg-gray-50"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            ADD NEW
          </button>
            </div>

            {/* Summary of your portfolio */}
            <div className="bg-[#7bb0f1] p-6 shadow-xl border border-black">
              <div className="flex justify-between gap-6">
                <div>
                <h2 className="text-xs text-gray-600">Summary of your portfolio</h2>
                <p className="mt-1 text-sm text-gray-900">Monday 21 Jan</p>
                <p className="text-base leading-relaxed text-gray-900 mt-12">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                </div>
                <div className="h-40 w-40 shrink-0 rounded-lg bg-gradient-to-br from-amber-100 via-blue-50 to-green-50 flex items-center justify-center">
                  <svg viewBox="0 0 120 80" className="h-full w-full p-2">
                    <circle cx="100" cy="20" r="12" fill="#fbbf24" />
                    <path d="M0 60 Q30 40 60 60 T120 50 L120 80 L0 80 Z" fill="#93c5fd" opacity="0.8" />
                    <path d="M0 65 Q40 50 80 65 T120 55 L120 80 L0 80 Z" fill="#86efac" opacity="0.9" />
                    <rect x="15" y="45" width="18" height="35" rx="2" fill="#60a5fa" />
                    <rect x="45" y="40" width="22" height="40" rx="2" fill="#f97316" />
                    <rect x="80" y="48" width="20" height="32" rx="2" fill="#e5e7eb" />
                    <path d="M55 35 L65 25 L75 35 L70 50 L60 50 Z" fill="#22c55e" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Wealth Projections */}
              <div className="lg:col-span-2 bg-white border border-black shadow-xl">
                <div className="flex items-center justify-between bg-[#82d3bf] px-3 py-3 border-b border-black">
                  <div className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    <h2 className="text-base font-semibold text-gray-800">Wealth Projections</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(!settingsOpen)}
                    className="flex items-center gap-1.5 border border-black bg-white px-3 py-1.5 text-[9px] font-medium text-black"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    SETTINGS
                  </button>
                </div>
                <div className="p-4">
                <p className="mt-2 text-2xl font-bold text-gray-900">$13,107,926.29 CAD</p>
                <p className="text-sm text-gray-500">$61,106,056.71 (+466.18%) ALL TIME</p>
                <div className="mt-4 flex gap-2">
                  <div className="flex flex-col justify-between text-xs text-gray-400">
                    <span>$100M</span>
                    <span>$75M</span>
                    <span>$50M</span>
                    <span>$25M</span>
                  </div>
                  <div className="flex-1">
                    <svg viewBox="0 0 400 120" className="h-48 w-full">
                      <defs>
                        <linearGradient id="g1" x1="0" y1="1" x2="0" y2="0">
                          <stop offset="0%" stopColor="#86efac" stopOpacity="0.5" />
                          <stop offset="100%" stopColor="#86efac" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="g2" x1="0" y1="1" x2="0" y2="0">
                          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="g3" x1="0" y1="1" x2="0" y2="0">
                          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M0 100 Q50 80 100 70 T200 50 T300 35 T400 25 L400 120 L0 120 Z" fill="url(#g1)" />
                      <path d="M0 105 Q50 85 100 75 T200 55 T300 40 T400 30 L400 120 L0 120 Z" fill="url(#g2)" />
                      <path d="M0 110 Q50 90 100 80 T200 60 T300 45 T400 35 L400 120 L0 120 Z" fill="url(#g3)" />
                      <path d="M0 100 Q50 80 100 70 T200 50 T300 35 T400 25" fill="none" stroke="#22c55e" strokeWidth="2" />
                      <path d="M0 105 Q50 85 100 75 T200 55 T300 40 T400 30" fill="none" stroke="#3b82f6" strokeWidth="1.5" />
                      <path d="M0 110 Q50 90 100 80 T200 60 T300 45 T400 35" fill="none" stroke="#8b5cf6" strokeWidth="1.5" />
                    </svg>
                    <div className="mt-1 flex justify-between text-xs text-gray-400">
                      <span>2026</span>
                      <span>2045</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between">
                  <div className="mt-3 flex flex-col flex-wrap items-start gap-1">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="text-gray-600">Likely Scenario: $13.4M-$74.2M</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="h-2 w-2 rounded-full bg-blue-500" />
                      <span className="text-gray-600">Optimistic Scenario: $13.4M-$89.7M</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="h-2 w-2 rounded-full bg-violet-500" />
                      <span className="text-gray-600">Conservative Scenario: $13.4M-$54.4M</span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-start gap-3 bg-[#4cc0a3] p-3">
                    <span className="text-2xl">&#x1F4B0;</span>
                    <p className="text-sm text-gray-700">In 20 years, we project your portfolio will be worth around $74.2M.</p>
                  </div>
                </div>
                </div>
              </div>

              {/* Action Items */}
              <div className="bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h2 className="text-base font-semibold text-gray-800">Action Items</h2>
                  </div>
                  <div className="flex items-center gap-1">
                    <button type="button" className="rounded p-1.5 text-gray-500 hover:bg-gray-100" aria-label="Add">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                    <button type="button" className="rounded p-1.5 text-gray-500 hover:bg-gray-100" aria-label="Layout">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <rect x="3" y="3" width="7" height="7" strokeWidth={2} />
                        <rect x="14" y="3" width="7" height="7" strokeWidth={2} />
                      </svg>
                    </button>
                    <button type="button" className="rounded p-1.5 text-gray-500 hover:bg-gray-100" aria-label="List">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <rect x="3" y="5" width="18" height="3" rx="0.5" />
                        <rect x="3" y="11" width="18" height="3" rx="0.5" />
                        <rect x="3" y="17" width="18" height="3" rx="0.5" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="mt-4 flex gap-1 rounded-lg bg-gray-100 p-1">
                  {(["Active", "Past", "Snoozed"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                        activeTab === tab ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-800"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <ul className="mt-4 space-y-3 max-h-64 overflow-y-auto">
                  {actionItems.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 rounded-lg border border-gray-100 p-3 hover:bg-gray-50">
                      <button
                        type="button"
                        onClick={() => toggleCheck(i)}
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-gray-300 hover:border-gray-400"
                      >
                        {checkedIds.has(i) && <span className="h-2.5 w-2.5 rounded-sm bg-green-600" />}
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-gray-800">{item.title}</p>
                        <p className="text-xs text-gray-500">{item.meta}</p>
                        <p className="mt-1 text-xs text-gray-400">Due {item.due}</p>
                      </div>
                      <div className="flex shrink-0 gap-1">
                        <button type="button" className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-red-500">
                          {item.alert === "bell" ? (
                            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                            </svg>
                          ) : (
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                          )}
                        </button>
                        <button type="button" className="rounded p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-600">
                          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* Total investment & return */}
              <div className="bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <h2 className="text-base font-semibold text-gray-800">Total investment & return</h2>
                </div>
                <p className="mt-3 text-sm text-gray-600">Return on investment</p>
                <p className="text-2xl font-bold text-violet-600">+120.5%</p>
                <p className="text-sm text-violet-500">(+18.7% ANNUALIZED)</p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">Total Investment To Date</p>
                    <p className="text-lg font-semibold text-gray-800">$1,383,049</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">With Stabilization</p>
                    <p className="text-lg font-semibold text-gray-800">$5,678,500</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm">
                  <p className="text-gray-700">Current Equity: $12,522,926</p>
                  <p className="text-gray-700">Total Invested: $5,678,500</p>
                  <a href="#" className="block font-medium text-blue-600 hover:underline">Gain/Loss: $6,844,426</a>
                </div>
              </div>

              {/* Portfolio Overview */}
              <div className="bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v15h20V7L12 2zm0 2.5l7 3.5v11H5v-11l7-3.5z" />
                  </svg>
                  <h2 className="text-base font-semibold text-gray-800">Portfolio Overview</h2>
                </div>
                <div className="mt-4 flex gap-4">
                  <div className="flex-1 rounded-lg bg-gray-50 p-4 text-center">
                    <p className="text-2xl font-bold text-gray-900">5</p>
                    <p className="text-sm text-gray-600">Buildings</p>
                  </div>
                  <div className="flex-1 rounded-lg bg-gray-50 p-4 text-center">
                    <p className="text-2xl font-bold text-gray-900">106</p>
                    <p className="text-sm text-gray-600">Units</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-gray-100 p-3">
                    <p className="text-xs text-gray-500">Annual Revenue</p>
                    <p className="font-semibold text-gray-800">$3,078,000</p>
                    <p className="text-xs text-gray-500">$256,500/MO</p>
                  </div>
                  <div className="rounded-lg border border-gray-100 p-3">
                    <p className="text-xs text-gray-500">Net Cashflow</p>
                    <p className="font-semibold text-gray-800">$275,929</p>
                    <p className="text-xs text-gray-500">$22,994/MO</p>
                  </div>
                  <div className="rounded-lg border border-gray-100 p-3">
                    <p className="text-xs text-gray-500">DSCR</p>
                    <p className="font-semibold text-gray-800">1.25x COVERAGE RATIO</p>
                  </div>
                  <div className="rounded-lg border border-gray-100 p-3">
                    <p className="text-xs text-gray-500">NOI</p>
                    <p className="font-semibold text-gray-800">$1,383,049</p>
                    <p className="text-xs text-gray-500">$115,254/MO</p>
                  </div>
                </div>
              </div>

              {/* Spending Analytics */}
              <div className="bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <h2 className="text-base font-semibold text-gray-800">Spending Analytics</h2>
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={spendCategory}
                      onChange={(e) => setSpendCategory(e.target.value)}
                      className="rounded border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-700"
                    >
                      <option>Repairs & Maintenance</option>
                      <option>Utilities</option>
                      <option>Insurance</option>
                    </select>
                    <select
                      value={spendPeriod}
                      onChange={(e) => setSpendPeriod(e.target.value)}
                      className="rounded border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-700"
                    >
                      <option>Last 3 Months</option>
                      <option>Last 6 Months</option>
                      <option>Last 12 Months</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4 h-32">
                  <svg viewBox="0 0 400 80" className="h-full w-full">
                    {[20, 35, 28, 45, 38, 52, 48, 58, 55, 62, 58, 65].map((h, i) => (
                      <rect
                        key={i}
                        x={i * 32 + 8}
                        y={70 - h}
                        width="24"
                        height={h}
                        rx="2"
                        fill="#f97316"
                        fillOpacity={0.6 + (i % 3) * 0.1}
                      />
                    ))}
                  </svg>
                </div>
                <p className="mt-2 text-xs text-gray-600">
                  Your &quot;{spendCategory}&quot; spend is $0 in the {spendPeriod.toLowerCase()} which represents 0.0% of your yearly revenue.
                </p>
                <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-3">
                  <span className="text-xl">&#x1F4B0;</span>
                  <p className="text-sm text-gray-700">This is 100% less than your projected 8.0%.</p>
                </div>
              </div>
            </div>

            {/* Property Units */}
            <div className="bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v15h20V7L12 2zm0 2.5l7 3.5v11H5v-11l7-3.5z" />
                </svg>
                <h2 className="text-base font-semibold text-gray-800">Property Units</h2>
              </div>
              <p className="mt-2 text-2xl font-bold text-gray-900">15 Buildings</p>
              <div className="mt-4 flex flex-wrap gap-1">
                {[...Array(15)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-8 w-8 rounded border shrink-0 ${
                      i < 7 ? "bg-blue-500 border-blue-600" : i < 12 ? "bg-gray-300 border-gray-400" : "bg-white border-gray-200"
                    }`}
                    title={i < 7 ? "Occupied" : i < 12 ? "Renovation" : "Vacant"}
                  />
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-8 rounded bg-blue-500" />
                  <span className="text-sm text-gray-600">7 Occupied</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-8 rounded bg-gray-300" />
                  <span className="text-sm text-gray-600">5 Renovation</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-8 rounded border border-gray-200 bg-white" />
                  <span className="text-sm text-gray-600">3 Vacant</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Simple modals for ADD NEW / SETTINGS */}
      {addNewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={() => setAddNewOpen(false)}>
          <div className="bg-white p-6 shadow-xl max-w-sm" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold">Add New</h3>
            <p className="mt-2 text-sm text-gray-600">Add a new property, unit, or task.</p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setAddNewOpen(false)} className="rounded-lg border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50">Cancel</button>
              <button onClick={() => setAddNewOpen(false)} className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800">Continue</button>
            </div>
          </div>
        </div>
      )}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={() => setSettingsOpen(false)}>
          <div className="bg-white p-6 shadow-xl max-w-sm" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold">Wealth Projections Settings</h3>
            <p className="mt-2 text-sm text-gray-600">Adjust scenario assumptions and time horizon.</p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setSettingsOpen(false)} className="rounded-lg border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50">Cancel</button>
              <button onClick={() => setSettingsOpen(false)} className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
