'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"

export default function ErrorPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const message = searchParams.get('message')

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-[500px]">
        <CardHeader>
          <div className="text-4xl font-bold text-destructive text-center">Error</div>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <h1 className="text-2xl font-semibold">Something went wrong</h1>
          {message && (
            <div className="p-4 rounded-lg bg-destructive/10 text-destructive">
              <p className="break-words">
                {decodeURIComponent(message)}
              </p>
            </div>
          )}
          <p className="text-muted-foreground">
            Please try again or contact support if the problem persists.
          </p>
        </CardContent>
        <CardFooter className="flex gap-4 justify-center">
          <Button onClick={() => router.push('/login')}>
            Back to Login
          </Button>
          <Button variant="outline" onClick={() => router.back()}>
            Go Back
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}