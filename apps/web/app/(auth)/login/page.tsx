import { Suspense } from "react"
import { GalleryVerticalEnd } from "lucide-react"

import { LoginForm } from "~/components/auth/login-form"
import { Logo } from "~/components/logo"

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-6">
        <Logo />
        <Suspense fallback={<div className="text-xs font-bold uppercase tracking-widest opacity-40">Loading...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  )
}
