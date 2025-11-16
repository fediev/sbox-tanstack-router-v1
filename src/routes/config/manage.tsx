import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/config/manage')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/config/manage"!</div>
}
