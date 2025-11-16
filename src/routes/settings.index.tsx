import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/settings/')({
  component: SettingsIndexComponent,
})

function SettingsIndexComponent() {
  return <div>Hello "/settings/"!</div>
}
