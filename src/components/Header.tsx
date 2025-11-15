import { Link } from '@tanstack/react-router'

export default function Header() {
  return (
    <header className="p-2 bg-gray-200">
      <nav className="flex gap-2">
        <Link to="/">Home</Link>
        <Link to="/about">about</Link>
      </nav>
    </header>
  )
}
