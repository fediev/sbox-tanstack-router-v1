import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

const linkProps = {
  className: 'block',
  activeOptions: { exact: true },
  activeProps: { className: 'font-bold' },
}
export const Route = createFileRoute('/settings')({
  component: SettingsLayoutComponent,
})

function SettingsLayoutComponent() {
  return (
    <div className="flex">
      <div className="h-dvh w-36 flex-none bg-amber-200 flex-col">
        <Link to="/settings" {...linkProps}>
          Settings Home
        </Link>
        <Link to="/settings/profile" {...linkProps}>
          Settings profile
        </Link>
        <Link to="/settings/dashboard" {...linkProps}>
          Settings dashboard
        </Link>
      </div>
      <div className="grow bg-green-200">
        <Outlet />
      </div>
    </div>
  )
}
