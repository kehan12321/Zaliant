import React from 'react';
export default function Footer(): JSX.Element {
  return (
    <footer className="border-t border-gray-800 py-8 text-center text-gray-400">
      © {new Date().getFullYear()} Zaliant
    </footer>
  );
}
