'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'

export function AuthForm() {
  const [signup, setSignup] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const router = useRouter()
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setPending(true)
    try {
      const result = signup ? await authClient.signUp.email({ name, email, password }) : await authClient.signIn.email({ email, password })
      if (result.error) { setError('Unable to sign in or create your account. Check your details and try again.'); return }
      router.push('/'); router.refresh()
    } catch { setError('Something went wrong. Please try again.') } finally { setPending(false) }
  }
  return <main className="auth-page"><Link className="shared-brand" href="/">finditout<span>.</span></Link><div className="auth-card"><p className="eyebrow">YOUR DEVELOPER WORKSPACE</p><h1>{signup ? 'Join the curious.' : 'Welcome back.'}</h1><p>{signup ? 'Create an account to save and share your discoveries.' : 'Sign in to pick up where you left off.'}</p><form onSubmit={submit}>{signup && <label>Name<input required autoComplete="name" value={name} onChange={e => setName(e.target.value)} /></label>}<label>Email<input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} /></label><label>Password<input required type="password" minLength={8} autoComplete={signup ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} /></label>{error && <p role="alert" className="form-error">{error}</p>}<button className="auth-submit" disabled={pending}>{pending ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}</button></form><p>{signup ? 'Already have an account?' : 'New to FindItOut?'} <button className="text-button" onClick={() => { setSignup(!signup); setError('') }}>{signup ? 'Sign in' : 'Create an account'}</button></p></div></main>
}
