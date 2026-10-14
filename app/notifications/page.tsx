"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";

interface NotificationItem {
  id: string;
  type: "buyer_inquiry" | "price_alert" | "weather" | "scan_update";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  actionLabel?: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n-1",
    type: "buyer_inquiry",
    title: "Wholesale Inquiry: Unga Millers Ltd",
    message: "Buyer is interested in 80 bags of your H614D White Maize listing in Trans Nzoia.",
    timestamp: "10 minutes ago",
    read: false,
    actionUrl: "/marketplace/lst-1",
    actionLabel: "View Buyer Details",
  },
  {
    id: "n-2",
    type: "price_alert",
    title: "Market Price Surge: Dry Red Onions",
    message: "Wholesale onion prices in Nairobi & Kajiado increased by 14% to KES 5,400 per 90kg bag.",
    timestamp: "2 hours ago",
    read: false,
    actionUrl: "/marketplace",
    actionLabel: "Check Market Prices",
  },
  {
    id: "n-3",
    type: "weather",
    title: "Heavy Rainfall Advisory: Western Highlands",
    message: "Kenya Met Department projects 45mm rainfall in Trans Nzoia and Uasin Gishu within 48h. Protect open drying crops.",
    timestamp: "1 day ago",
    read: true,
    actionUrl: "/farm",
    actionLabel: "View Farm Weather",
  },
  {
    id: "n-4",
    type: "scan_update",
    title: "Crop Scan Follow-Up: Late Blight on Tomatoes",
    message: "It has been 5 days since your tomato scan treatment. Have the leaf lesions stopped spreading?",
    timestamp: "3 days ago",
    read: true,
    actionUrl: "/scan/history",
    actionLabel: "Log Health Status",
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Notification Center"
          subtitle="Real-time alerts for buyer inquiries, price trends, and agronomic warnings"
          showBack={true}
          rightAction={
            <button
              onClick={markAllRead}
              className="text-xs text-forest-800 hover:text-forest-950 font-medium px-3 py-1.5 rounded-lg bg-forest-50 hover:bg-forest-100 transition-colors"
            >
              Mark all as read
            </button>
          }
        />

        <div className="mt-6 space-y-3">
          {notifications.map((n) => {
            const isUnread = !n.read;
            return (
              <div
                key={n.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isUnread
                    ? "bg-white border-forest-200/80 shadow-2xs ring-1 ring-forest-500/10"
                    : "bg-gray-50/60 border-gray-200/60"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      n.type === "buyer_inquiry"
                        ? "bg-emerald-100 text-emerald-800"
                        : n.type === "price_alert"
                        ? "bg-amber-100 text-amber-800"
                        : n.type === "weather"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-purple-100 text-purple-800"
                    }`}
                  >
                    {n.type === "buyer_inquiry" && (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    )}
                    {n.type === "price_alert" && (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                    )}
                    {n.type === "weather" && (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
                      </svg>
                    )}
                    {n.type === "scan_update" && (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`text-sm font-bold ${isUnread ? "text-gray-900" : "text-gray-700"}`}>
                        {n.title}
                      </h3>
                      <span className="text-[11px] text-gray-400 shrink-0">
                        {n.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      {n.message}
                    </p>

                    {n.actionUrl && (
                      <div className="mt-3">
                        <Link
                          href={n.actionUrl}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-forest-800 hover:text-forest-950"
                        >
                          <span>{n.actionLabel}</span>
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
