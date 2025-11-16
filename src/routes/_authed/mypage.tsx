import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed/mypage')({
  component: MyPageComponent,
})

function MyPageComponent() {
  return <div>Hello "/_authed/mypage"!</div>
}
