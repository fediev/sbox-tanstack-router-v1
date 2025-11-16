import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/profile')({
  component: SettingsProfileComponent,
})

function SettingsProfileComponent() {
  return <div>Hello "/settings/profile"!</div>
}
