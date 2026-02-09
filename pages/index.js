import { useEffect, useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [countdown, setCountdown] = useState(3)
  const [status, setStatus] = useState('Preparing to launch...')

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1)
        setStatus(`Launching in ${countdown - 1}...`)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (countdown === 0) {
      setStatus('Opening Google...')
      window.open('https://www.google.com', '_blank')

      setTimeout(() => {
        setStatus('Launching Qwen Chat...')
        window.open('https://chat.qwenlm.ai/', '_blank')

        setTimeout(() => {
          setStatus('✓ Both tabs opened successfully!')
        }, 500)
      }, 1000)
    }
  }, [countdown])

  const handleManualLaunch = () => {
    window.open('https://www.google.com', '_blank')
    setTimeout(() => {
      window.open('https://chat.qwenlm.ai/', '_blank')
    }, 500)
  }

  return (
    <>
      <Head>
        <title>Qwen Chat Launcher</title>
        <meta name="description" content="Launch Google and Qwen Chat" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className="container">
        <div className="card">
          <h1>🚀 Qwen Chat Launcher</h1>
          <div className="status">
            <p className="status-text">{status}</p>
            {countdown > 0 && (
              <div className="countdown">{countdown}</div>
            )}
          </div>
          <div className="button-group">
            <button onClick={handleManualLaunch} className="btn-primary">
              Launch Now
            </button>
            <a href="https://www.google.com" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Open Google
            </a>
            <a href="https://chat.qwenlm.ai/" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Open Qwen Chat
            </a>
          </div>
          <div className="info">
            <p>This app will automatically open:</p>
            <ul>
              <li>Google.com</li>
              <li>Qwen Chat (chat.qwenlm.ai)</li>
            </ul>
            <p className="note">Note: Pop-up blocker must be disabled for automatic launch</p>
          </div>
        </div>
      </main>
    </>
  )
}
