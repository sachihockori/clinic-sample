import Link from 'next/link';
import { client } from '../../lib/microcms';

export const metadata = { title: '治療メニュー一覧 | さくらメディカルクリニック' };

export default async function BlogList() {
  const { contents: posts } = await client.get({
    endpoint: 'blog',
    queries: { limit: 100 },
  });

  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">治療メニュー一覧</h1>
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
      </div>
    </section>
  );
}