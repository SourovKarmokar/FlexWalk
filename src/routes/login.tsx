import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  return (
    <div className="container-px mx-auto max-w-md py-16 lg:py-24">
      <h1 className="font-display text-3xl lg:text-4xl font-bold text-center mb-2">Welcome back</h1>
      <p className="text-center text-muted-foreground mb-10">Sign in to your FlexWalk account.</p>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <label className="block">
          <span className="text-xs font-medium text-muted-foreground">Email</span>
          <input type="email" className="mt-1 w-full h-11 px-4 rounded-lg border" />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-muted-foreground">Password</span>
          <input type="password" className="mt-1 w-full h-11 px-4 rounded-lg border" />
        </label>
        <button className="w-full bg-foreground hover:bg-brand text-background py-3 rounded-full font-medium transition-colors">Sign in</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to FlexWalk? <Link to="/register" className="text-brand font-medium hover:underline">Create account</Link>
      </p>
    </div>
  );
}