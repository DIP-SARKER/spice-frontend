import { Link } from 'react-router-dom'
import { GhostButton } from '../components/common/Ui'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center">
      <p className="font-mono text-sm uppercase tracking-widest text-slate-400">404</p>
      <h1 className="font-display text-2xl font-semibold text-ink">This table doesn't exist</h1>
      <p className="max-w-xs text-sm text-slate-500">The page you're looking for isn't on the menu.</p>
      <Link to="/">
        <GhostButton className="mt-2">Back to start</GhostButton>
      </Link>
    </div>
  )
}
