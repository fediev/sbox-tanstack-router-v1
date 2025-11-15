import { Link } from '@tanstack/react-router'

const activeProps = {
  className: 'text-red-500',
}

const menus = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/posts', label: 'Posts' },
]

export default function Header() {
  return (
    <header className="p-2 bg-gray-200">
      <nav className="flex gap-2">
        {menus.map(({ to, label }) => (
          <Link key={to} to={to} activeProps={activeProps}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
