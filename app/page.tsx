"use client"

import React from 'react';
import MembersTable from "../components/MembersTable";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Members</h1>
      <MembersTable />
    </main>
  );
}

