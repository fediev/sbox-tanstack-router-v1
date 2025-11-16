import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/books/{-$bookId}')({
  component: BooksComponent,
})

function BooksComponent() {
  const { bookId } = Route.useParams()

  console.log('# BooksComponent', bookId)
  return (
    <div>
      <h1>books (optional path params)</h1>
      <div>
        {typeof bookId === 'undefined'
          ? 'book list page'
          : `book ${bookId} page`}
      </div>
    </div>
  )
}
