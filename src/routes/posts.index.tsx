import { createFileRoute, Link } from '@tanstack/react-router'

type Post = { id: number; title: string }
export const Route = createFileRoute('/posts/')({
  component: PostsIndexComponent,
  loader: getPosts,
})

function PostsIndexComponent() {
  const posts = Route.useLoaderData()

  console.log('# PostsIndexComponent', posts)
  return (
    <div>
      <h1>post list</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/posts/$postId`} params={{ postId: '' + post.id }}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

async function getPosts(): Promise<Post[]> {
  console.log('- getPosts()')
  return [
    { id: 1, title: 'post-01' },
    { id: 2, title: 'post-02' },
    { id: 3, title: 'post-03' },
    { id: 4, title: 'post-04' },
    { id: 5, title: 'post-05' },
    { id: 6, title: 'post-06' },
    { id: 7, title: 'post-07' },
  ]
}
