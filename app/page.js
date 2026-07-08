import Link from 'next/link';
import { client } from '../lib/microcms';

export default async function Home() {
  const { contents: posts } = await client.get({
    endpoint: 'blog',
    queries: { limit: 3 },
  });

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>あなたと家族の"かかりつけ"に。</h1>
          <p>さくらメディカルクリニックは、内科・皮膚科・予防接種まで幅広く対応する地域密着のクリニックです。</p>
          <Link href="/about" className="btn">当院についてはこちら</Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">当院の特徴</h2>
          <div className="features">
            <div className="feature-card">
              <h3>丁寧な問診</h3>
              <p>お一人おひとりのお話をしっかり伺い、納得のいく治療方針をご提案します。</p>
            </div>
            <div className="feature-card">
              <h3>予約不要</h3>
              <p>急な体調不良でも安心。当日順番受付にも対応しています。</p>
            </div>
            <div className="feature-card">
              <h3>バリアフリー</h3>
              <p>ベビーカーや車椅子でもご来院いただきやすい院内設計です。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">治療メニュー ピックアップ</h2>
          <div className="blog-grid">
            {posts.map((post) => (
              <Link href={`/blog/${post.id}`} key={post.id} className="blog-card">
                {post.thumbnail && (
                  <img src={post.thumbnail.url} alt={post.title} className="blog-card-img" />
                )}
                <div className="blog-card-body">
                  {post.category && <span className="badge">{post.category}</span>}
                  <h3>{post.title}</h3>
                  <p>{post.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="center">
            <Link href="/blog" className="btn btn-outline">治療メニュー一覧を見る</Link>
          </div>
        </div>
      </section>
    </>
  );
}