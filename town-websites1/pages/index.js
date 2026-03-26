import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Welcome to Town Website</h1>
      <Link href="/cart">Go to Cart</Link>
    </div>
  );
}
