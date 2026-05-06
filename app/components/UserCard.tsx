"use client";

import Link from "next/link";

export default function UserCard({ user }: any) {
  return (
    <div className="card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>

      <Link href={`/users/${user.id}`}>
        <button>View</button>
      </Link>
    </div>
  );
}