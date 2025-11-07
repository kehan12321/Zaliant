import Link from 'next/link';
import products from '../../data/products.json';
import React from 'react';

export default function Store(): JSX.Element {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Store</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="p-4 bg-gray-800 rounded">
            <h3 className="font-bold">{p.title}</h3>
            <p className="text-sm text-gray-300">{p.short}</p>
            <div className="mt-3 flex justify-between items-center">
              <div>{p.price ? `$${p.price}` : ''}</div>
              <Link href={`/product?id=${p.id}`}><a className="px-3 py-1 bg-zpurple text-black rounded">View</a></Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
