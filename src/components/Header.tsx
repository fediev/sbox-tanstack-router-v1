import { Link, type ActiveOptions } from '@tanstack/react-router'

const activeProps = {
  className: 'text-red-500',
}

type Menu = {
  to: string
  label: string
  params?: Record<string, string>
  activeOptions?: ActiveOptions
}

const menus: Menu[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/posts', label: 'Posts' },
  { to: '/books', label: 'Books', activeOptions: { exact: true } },
  { to: '/books/1', label: 'Book-1', params: { bookId: '1' } },
  { to: '/settings', label: 'Settings' },
  { to: '/config', label: 'Config' },
  { to: '/mypage', label: 'My Page' },
]

export default function Header() {
  return (
    <header className="p-2 bg-gray-200">
      <nav className="flex gap-2">
        {menus.map(({ to, label, params, activeOptions }) => (
          <Link
            key={to}
            to={to}
            params={params}
            activeOptions={activeOptions}
            activeProps={activeProps}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
