import { GalleryVerticalEnd } from "lucide-react"
import { Logo } from "~/components/logo"

import { SignupForm } from "~/components/auth/signup-form"

export default function SignupPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-6">
        <Logo />
        <SignupForm />
      </div>
    </div>
  )
}
