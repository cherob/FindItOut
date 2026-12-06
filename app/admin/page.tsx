import Link from 'next/link'

export default function AdminPage() {
  return <main className="auth-page"><Link className="shared-brand" href="/">finditout<span>.</span></Link><div className="auth-card"><p className="eyebrow">ADMIN ACCESS</p><h1>Admin setup is pending.</h1><p>Administrator access has not been configured yet. The admin panel remains locked.</p><Link className="auth-submit" href="/sign-in">Sign in or create an account</Link></div></main>
}
