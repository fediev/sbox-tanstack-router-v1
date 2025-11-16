import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings_/dashboard')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/setting_/dashboard"!</div>
}
