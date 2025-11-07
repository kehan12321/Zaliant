import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

export default function Header(): JSX.Element {
  return (
    <header className="sticky top-0 bg-gray-900 border-b border-gray-800 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Home" legacyBehavior>
            <a className="flex items-center gap-3">
              <Image src="/zaliant-logo.png" alt="Zaliant" width={44} height={44} />
              <span className="text-white font-bold">ZALIANT</span>
            </a>
          </Link>
        </div>

        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/" legacyBehavior><a className="text-gray-200 hover:text-white">Home</a></Link>
          <Link href="/store" legacyBehavior><a className="text-gray-200 hover:text-white">Store</a></Link>
          <Link href="/dashboard" legacyBehavior><a className="text-gray-200 hover:text-white">Dashboard</a></Link>
          <a
            href="https://discord.gg/9HKMmz5FX3"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-200 hover:text-white"
          >
            Support
          </a>
        </nav>

        <div className="hidden md:flex gap-3 items-center">
          <Link href="/cart" legacyBehavior>
            <a className="text-gray-300 hover:text-white">Cart</a>
          </Link>
          <Link href="/login" legacyBehavior>
            <a className="bg-zpurple text-black px-3 py-1 rounded font-semibold">Login</a>
          </Link>
        </div>

        <div className="md:hidden">
          <details className="relative">
            <summary className="list-none cursor-pointer text-gray-200 py-2 px-3 rounded hover:bg-gray-800">Menu</summary>
            <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded shadow-lg z-50">
              <ul className="flex flex-col">
                <li className="px-4 py-2 hover:bg-gray-800"><Link href="/" legacyBehavior><a>Home</a></Link></li>
                <li className="px-4 py-2 hover:bg-gray-800"><Link href="/store" legacyBehavior><a>Store</a></Link></li>
                <li className="px-4 py-2 hover:bg-gray-800"><Link href="/dashboard" legacyBehavior><a>Dashboard</a></Link></li>
                <li className="px-4 py-2 hover:bg-gray-800"><a href="https://discord.gg/9HKMmz5FX3" target="_blank" rel="noopener noreferrer">Support</a></li>
                <li className="px-4 py-2 hover:bg-gray-800"><Link href="/cart" legacyBehavior><a>Cart</a></Link></li>
                <li className="px-4 py-2 hover:bg-gray-800"><Link href="/login" legacyBehavior><a>Login</a></Link></li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
