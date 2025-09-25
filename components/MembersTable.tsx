"use client";

import React, { useEffect, useState } from "react";
import { graphqlRequest } from "../lib/graphqlClient";
import { GET_MEMBERS } from "../queries/members";
import StatusBadge from "./StatusBadge";
import FilterDropdown from "./FilterDropdown";
import { Member } from "../types/Member";

export default function MembersTable() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMembers() {
      try {
        const data = await graphqlRequest<{ members: { edges: { node: Member }[] } }>(
          GET_MEMBERS,
          { first: 10 }
        );
        setMembers(data.members.edges.map((e) => e.node));
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchMembers();
  }, []);

  if (loading) return <p>Loading members...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <div className="space-y-6">
      {/* Filters Row */}
      <div className="flex gap-4 flex-wrap">
        <FilterDropdown
          label="Name"
          options={["Alice", "Bob", "Charlie"]}
          onSelect={(v) => console.log("Selected name:", v)}
        />
        <FilterDropdown
          label="Verification Status"
          options={["Verified", "Unverified", "Pending"]}
          onSelect={(v) => console.log("Selected verification:", v)}
        />
        <FilterDropdown
          label="Status"
          options={["Active", "Blacklisted", "Disabled"]}
          onSelect={(v) => console.log("Selected status:", v)}
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-700 shadow">
        <table className="w-full border-collapse">
          <thead className="bg-[var(--surface)] text-[var(--text-secondary)]">
            <tr>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Verification Status</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Mobile</th>
              <th className="px-4 py-3 text-left">Domain</th>
              <th className="px-4 py-3 text-left">Date Registered</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Last Active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {members.map((node) => (
              <tr
                key={node.id}
                className="hover:bg-gray-800 transition-colors"
              >
                <td className="px-4 py-3">{node.name}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={node.verificationStatus} />
                </td>
                <td className="px-4 py-3">{node.emailAddress}</td>
                <td className="px-4 py-3">{node.mobileNumber}</td>
                <td className="px-4 py-3">{node.domain}</td>
                <td className="px-4 py-3">
                  {new Date(node.dateTimeCreated).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={node.status} />
                </td>
                <td className="px-4 py-3">
                  {new Date(node.dateTimeLastActive).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
