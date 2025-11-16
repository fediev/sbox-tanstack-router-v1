import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/config/dashboard')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/config/dashboard"!</div>
}
