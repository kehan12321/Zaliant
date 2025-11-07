import Link from 'next/link';
import React from 'react';

export default function Home(): JSX.Element {
  return (
    <div className="space-y-10">
      <section className="pt-8">
        <div className="p-8 rounded-2xl bg-gray-800">
          <h1 className="text-4xl font-bold">Zaliant — Optimize. Perform. Dominate.</h1>
          <p className="text-gray-300 mt-3">All-in-one performance packs, utilities and safetools for gamers.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/store"><a className="px-4 py-2 bg-zpurple text-black rounded">Open Store</a></Link>
            <Link href="/support"><a className="px-4 py-2 border rounded text-gray-300">Support</a></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
