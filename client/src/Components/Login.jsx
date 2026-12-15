import React from 'react'
import { useKindeAuth } from '@kinde-oss/kinde-auth-react'

const Login = () => {
  const { login } = useKindeAuth()

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">
      <div className="w-full max-w-md">

        {/* Logo and Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary text-primary-content text-2xl font-bold mb-4">
            T
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            TimeTrack
          </h1>

          <p className="text-base-content/60 mt-2">
            Track your time. Manage your projects. Stay productive.
          </p>
        </div>

        {/* Login Card */}
        <div className="card bg-base-100 shadow-xl border border-base-300">
          <div className="card-body p-8">

            <div className="mb-5">
              <h2 className="text-2xl font-semibold">
                Welcome back
              </h2>

              <p className="text-base-content/60 mt-2 text-sm">
                Sign in to access your freelancer dashboard.
              </p>
            </div>

            <button
              className="btn btn-primary w-full"
              onClick={() => login()}
            >
              Continue with Kinde
            </button>

            <div className="divider text-xs text-base-content/50">
              SECURE AUTHENTICATION
            </div>

            <p className="text-xs text-center text-base-content/50 leading-relaxed">
              Your account is securely managed through Kinde.
              Your credentials are never stored by TimeTrack.
            </p>

          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-base-content/50 mt-8">
          © {new Date().getFullYear()} TimeTrack. All rights reserved.
        </p>

      </div>
    </div>
  )
}

export default Login