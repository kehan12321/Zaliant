import { useRouter } from 'next/router';
import products from '../data/products.json';
import React from 'react';

export default function Product(): JSX.Element {
  const { query } = useRouter();
  const id = Array.isArray(query.id) ? query.id[0] : query.id;
  const product = products.find((p) => p.id === id) || null;
  if (!product) return <div>Product not found or loading.</div>;
  return (
    <div>
      <h2 className="text-2xl font-bold">{product.title}</h2>
      <p className="text-gray-300">{product.long}</p>
    </div>
  );
}
