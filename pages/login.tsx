import React from 'react';
export default function Login(): JSX.Element {
  return (
    <div className="max-w-md mx-auto p-6 bg-gray-800 rounded">
      <h2 className="text-2xl font-bold">Client Login</h2>
      <form>
        <input className="w-full p-3 mt-3 rounded bg-gray-700" placeholder="Email" />
        <input className="w-full p-3 mt-3 rounded bg-gray-700" placeholder="Password" type="password" />
        <button className="mt-4 px-4 py-2 bg-zpurple text-black rounded">Sign In</button>
      </form>
    </div>
  );
}
