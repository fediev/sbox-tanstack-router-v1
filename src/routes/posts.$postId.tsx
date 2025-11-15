import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/posts/$postId')({
  component: PostComponent,
  loader: getPost,
})

function PostComponent() {
  const params = Route.useParams()
  const post = Route.useLoaderData()

  console.log('# PostComponent', params, post)
  return (
    <div>
      <h1>post detail</h1>
      <div>post id: {post.id}</div>
      <div>title: {post.title}</div>
      <div>content: {post.content}</div>
    </div>
  )
}

async function getPost({ params }: { params: { postId: string } }) {
  console.log('- getPost()', params.postId)
  const postId = parseInt(params.postId, 10)
  return {
    id: postId,
    title: `post-${postId}`,
    content: `post content ${postId}`,
  }
}
