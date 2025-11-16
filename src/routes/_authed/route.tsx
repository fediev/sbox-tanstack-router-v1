import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_authed')({
  component: AuthLayoutComponent,
  beforeLoad: async () => {
    console.log('- AuthLayoutComponent beforeLoad')
  },
})

function AuthLayoutComponent() {
  return (
    <div className="bg-green-100 h-dvh">
      <div className="border border-amber-400 p-2 space-x-2">
        <Link to="/mypage">Mypage</Link>
        <Link to="/logout">Logout</Link>
      </div>
      <Outlet />
    </div>
  )
}
