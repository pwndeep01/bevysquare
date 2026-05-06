"use client";

import { useState } from "react";

export default function UserForm({ user, onSubmit }: any) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ ...user, name, email });
      }}
      className="form"
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />

      <button type="submit">Save</button>
    </form>
  );
}