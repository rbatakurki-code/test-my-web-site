// import { client } from '@lib/sanity';
import { createClient } from '@sanity/client';

// Create the Sanity client instance directly here
const client = createClient({
  projectId: 'lu25et2h', // replace with your actual project ID
  dataset: 'production',        // replace with your actual dataset
  useCdn: true,
  apiVersion: '2023-01-01',     // replace with your preferred API version
});


type Post = {
  _id: string;
  title: string;
  content: string;
};

export async function getStaticProps() {
  const posts = await client.fetch(`*[_type == "post"]{_id, title, content}`);
  return {
    props: { posts },
    revalidate: 60, // Optional ISR
  };
}

export default function Home({ posts }: { posts: Post[] }) {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Blog Posts</h1>
      {posts.map(post => (
        <div key={post._id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </main>
  );
}
