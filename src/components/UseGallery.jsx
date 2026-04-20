"use client";
import { Suspense, use } from "react";
import '../assets/global.css'
// import '../assets/profile.png'


function fetchUsers() {
  return fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json());
}

function UserCard({ user }) {
  return (
    <div className="bg-gray-200 rounded-xl shadow-md p-6 text-center w-72">
      {/* Avatar */}
      <div className="flex justify-center mb-4">
        <div className="w-24 h-24 rounded-full bg-red-400 flex items-center justify-center text-white text-2xl font-bold">
          {/* {user.name.charAt(0)} */}
          <img src="src/assets/profile.png" alt={user.name.charAt(0)} />
        </div>
      </div>

  {/* Name */}
  <h2 className="text-lg font-semibold mb-3">
    Name: {user.name}
  </h2>

  {/* Details */}
  <div className="text-sm text-gray-700 space-y-2">
    <p><strong>Username:</strong> {user.username}</p>
    <p><strong>Email:</strong> {user.email}</p>
    <p><strong>Phone:</strong> {user.phone}</p>
    <p><strong>Company:</strong> {user.company.name}</p>
  </div>
</div>
  );
}


function UserList({ usersPromise }) {
  const users = use(usersPromise);

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}


export default function UserGallery() {
  const usersPromise = fetchUsers();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-500 p-6">
      <h1 className="text-white text-3xl font-bold text-center mb-8">
        User Card Gallery
      </h1>

  <Suspense fallback={<p className="text-white text-center">Loading users...</p>}>
    <UserList usersPromise={usersPromise} />
  </Suspense>
</div>
  );
}