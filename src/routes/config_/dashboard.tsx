import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/config_/dashboard')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/config_/dashboard"!</div>
}
