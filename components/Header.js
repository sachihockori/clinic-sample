import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          さくら<span>メディカルクリニック</span>
        </Link>
        <nav className="nav">
          <Link href="/">トップ</Link>
          <Link href="/about">当院について</Link>
          <Link href="/blog">治療メニュー</Link>
        </nav>
      </div>
    </header>
  );
}