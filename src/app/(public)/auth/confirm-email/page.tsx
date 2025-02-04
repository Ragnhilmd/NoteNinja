import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Mail } from "lucide-react"

export default function ConfirmEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-[500px]">
        <CardHeader>
          <div className="mx-auto rounded-full bg-primary/10 p-3 mb-4">
            <Mail className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="text-2xl text-center">Check your email</CardTitle>
          <CardDescription className="text-center">
            We&apos;ve sent you a confirmation link to your email address
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-muted-foreground">
            Click the link in the email to confirm your account. If you don&apos;t see the email, check your spam folder.
          </p>
          <div className="text-sm text-muted-foreground">
            <p>Didn&apos;t receive the email?</p>
            <p>Check your spam folder or contact support.</p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <Link href="/login">
            <Button variant="outline">
              Back to Login
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
} 