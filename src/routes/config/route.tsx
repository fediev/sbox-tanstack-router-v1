import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

const linkProps = {
  className: 'block',
  activeOptions: { exact: true },
  activeProps: { className: 'font-bold' },
}

export const Route = createFileRoute('/config')({
  component: ConfigLayoutComponent,
})

function ConfigLayoutComponent() {
  return (
    <div className="flex">
      <div className="h-dvh w-36 flex-none bg-blue-200 flex-col">
        <Link to="/config" {...linkProps}>
          Config Home
        </Link>
        <Link to="/config/manage" {...linkProps}>
          Config manage
        </Link>
        <Link to="/config/dashboard" {...linkProps}>
          Config dashboard
        </Link>
      </div>
      <div className="grow bg-yellow-200">
        <Outlet />
      </div>
    </div>
  )
}
