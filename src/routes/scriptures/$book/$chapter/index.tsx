import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/scriptures/$book/$chapter/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/scriptures/$book/$chapter/"!</div>
}
