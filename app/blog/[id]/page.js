import { client } from '../../../lib/microcms';

export async function generateStaticParams() {
  const { contents: posts } = await client.get({ endpoint: 'blog', queries: { limit: 100 } });
  return posts.map((post) => ({ id: post.id }));
}

export async function generateMetadata({ params }) {
  const post = await client.get({ endpoint: 'blog', contentId: params.id });
  return { title: `${post.title} | さくらメディカルクリニック` };
}

export default async function BlogDetail({ params }) {
  const post = await client.get({ endpoint: 'blog', contentId: params.id });

  return (
    <section className="section">
      <div className="container narrow">
        {post.category && <span className="badge">{post.category}</span>}
        <h1 className="page-title" style={{ marginTop: 12 }}>{post.title}</h1>
        <p className="post-date">{new Date(post.publishedAt).toLocaleDateString('ja-JP')}</p>

        {post.thumbnail && (
          <img src={post.thumbnail.url} alt={post.title} className="post-thumbnail" />
        )}

        <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
    </section>
  );
}