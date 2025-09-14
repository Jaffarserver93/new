import Link from 'next/link';

export default function AuthError() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <div className="text-center p-8 max-w-md">
        <h1 className="text-3xl font-bold text-destructive mb-4">Authentication Error</h1>
        <p className="text-muted-foreground mb-6">
          Something went wrong during the authentication process. Please try again.
        </p>
        <Link href="/" className="text-primary hover:underline">
          Go back to the homepage
        </Link>
      </div>
    </div>
  );
}
