import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/dashboard')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/setting/dashboard"!</div>
}
