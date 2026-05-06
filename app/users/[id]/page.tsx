"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import api from "../../lib/axios";
import UserForm from "../../components/UserForm";

export default function UserPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [user, setUser] = useState<any>(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!id) return;

    api.get(`/users/${id}`)
      .then((res) => setUser(res.data))
      .catch(() => console.log("User not found"));
  }, [id]);

  const handleUpdate = async (updatedData: any) => {
    const oldUser = user;
    setUser(updatedData);

    try {
      await api.put(`/users/${id}`, updatedData);
    } catch {
      setUser(oldUser);
    }
  };

  const handleDelete = async () => {
    router.push("/users");

    try {
      await api.delete(`/users/${id}`);
    } catch {
      alert("Delete failed");
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>User Details</h2>

      {!editing ? (
        <>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>

          <button onClick={() => setEditing(true)}>Update</button>
          <button onClick={handleDelete}>Delete</button>
        </>
      ) : (
        <UserForm
          user={user}
          onSubmit={(data: any) => {
            handleUpdate(data);
            setEditing(false);
          }}
        />
      )}
    </div>
  );
}