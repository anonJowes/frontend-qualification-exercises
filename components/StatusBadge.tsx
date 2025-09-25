"use client";
import React from 'react';
import { StatusType } from '../types/Member';

const statusStyles: Record<StatusType, string> = {
  Verified: "bg-green-900/30 text-green-400 border border-green-500/40",
  Unverified: "bg-red-900/30 text-red-400 border border-red-500/40",
  Pending: "bg-yellow-900/30 text-yellow-400 border border-yellow-500/40",
  Active: "bg-emerald-900/30 text-emerald-400 border border-emerald-500/40",
  Blacklisted: "bg-red-900/40 text-red-500 border border-red-500/40",
  Disabled: "bg-gray-800 text-gray-400 border border-gray-600/40",
};

export default function StatusBadge({ status }: { status: StatusType }) {
  return (
    <span
      className={`px-3 py-1 text-sm rounded-full font-medium ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}
