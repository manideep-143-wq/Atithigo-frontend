import Logo from './Logo'
export default function Footer() {
  return (
    <footer className="mt-16 bg-ink py-10 text-white/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
        <Logo light />
        <p className="text-sm">Demo project. Orders, payments and delivery tracking are simulated.</p>
      </div>
    </footer>
  )
}
