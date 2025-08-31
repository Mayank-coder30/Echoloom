"use client";
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-cover bg-center bg-spaceStars text-white flex flex-col items-center justify-center px-4 py-12 pt-20">
      <main className="flex flex-col items-center justify-center w-full flex-1 mt-8">
        <div className="w-full max-w-md bg-pirateBlack/90 border-4 border-cyanGlow rounded-3xl shadow-glowCyan p-8 flex flex-col items-center">
          <h1 className="font-pirate text-4xl text-cyanGlow mb-6 text-center drop-shadow-glowCyan">Login to EchoLoom</h1>
          {/* Google Login Button */}
          
          <form className="w-full flex flex-col gap-5">
            <div>
              <label htmlFor="email" className="block text-goldAccent font-bold mb-1">Email</label>
              <input
                id="email"
                type="email"
                required
                className="w-full px-4 py-2 rounded-xl bg-chestBrown/80 border-2 border-goldAccent text-white focus:outline-none focus:ring-2 focus:ring-cyanGlow placeholder:text-white/60"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-goldAccent font-bold mb-1">Password</label>
              <input
                id="password"
                type="password"
                required
                className="w-full px-4 py-2 rounded-xl bg-chestBrown/80 border-2 border-goldAccent text-white focus:outline-none focus:ring-2 focus:ring-cyanGlow placeholder:text-white/60"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="mt-2 bg-cyanGlow text-pirateBlack font-bold py-3 rounded-xl border-2 border-goldAccent shadow-glowCyan hover:bg-purpleGlow hover:text-goldAccent transition-all duration-300 text-lg"
            >
              Login
            </button>
          </form>
          {/* Google Login Button (official style, above form) */}
          <button
            type="button"
            className="flex items-center bg-transparent dark:bg-transparent border border-gray-300 rounded-lg shadow-md px-6 py-3 text-lg font-bold text-gray-800 dark:text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 my-6 w-full justify-center"
            onClick={() => import('next-auth/react').then(mod => mod.signIn('google'))}
          >
            <svg className="h-6 w-6 mr-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48">
              <g>
                <path d="M9.82727273,24 C9.82727273,22.4757333 10.0804318,21.0144 10.5322727,19.6437333 L2.62345455,13.6042667 C1.08206818,16.7338667 0.213636364,20.2602667 0.213636364,24 C0.213636364,27.7365333 1.081,31.2608 2.62025,34.3882667 L10.5247955,28.3370667 C10.0772273,26.9728 9.82727273,25.5168 9.82727273,24" fill="#FBBC05" />
                <path d="M23.7136364,10.1333333 C27.025,10.1333333 30.0159091,11.3066667 32.3659091,13.2266667 L39.2022727,6.4 C35.0363636,2.77333333 29.6954545,0.533333333 23.7136364,0.533333333 C14.4268636,0.533333333 6.44540909,5.84426667 2.62345455,13.6042667 L10.5322727,19.6437333 C12.3545909,14.112 17.5491591,10.1333333 23.7136364,10.1333333" fill="#EB4335" />
                <path d="M23.7136364,37.8666667 C17.5491591,37.8666667 12.3545909,33.888 10.5322727,28.3562667 L2.62345455,34.3946667 C6.44540909,42.1557333 14.4268636,47.4666667 23.7136364,47.4666667 C29.4455,47.4666667 34.9177955,45.4314667 39.0249545,41.6181333 L31.5177727,35.8144 C29.3995682,37.1488 26.7323182,37.8666667 23.7136364,37.8666667" fill="#34A853" />
                <path d="M46.1454545,24 C46.1454545,22.6133333 45.9318182,21.12 45.6113636,19.7333333 L23.7136364,19.7333333 L23.7136364,28.8 L36.3181818,28.8 C35.6879545,31.8912 33.9724545,34.2677333 31.5177727,35.8144 L39.0249545,41.6181333 C43.3393409,37.6138667 46.1454545,31.6490667 46.1454545,24" fill="#4285F4" />
              </g>
            </svg>
            <span>Continue with Google</span>
          </button>
          <div className="mt-6 text-center">
            <span className="text-white/80">Don't have an account?</span>
            <Link href="/auth/signup" className="ml-2 text-goldAccent hover:text-cyanGlow font-bold underline">Sign Up</Link>
          </div>
          <Link href="/" className="mt-8 text-cyanGlow hover:text-goldAccent underline">← Back to Home</Link>
        </div>
      </main>
    </div>
  );
}

