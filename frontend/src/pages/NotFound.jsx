import Button from "../components/Button";
import Logo from "../components/Logo";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-5 py-12">
      <div className="flex max-w-md flex-col items-start gap-4">
        <Logo />
        <p className="font-display text-6xl font-bold text-accent">404</p>
        <h1 className="page-title">Page not found</h1>
        <p className="text-ink-muted">
          We could not find the page you were looking for. It may have moved, or the address may be wrong.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button to="/dashboard">Go to dashboard</Button>
          <Button to="/" variant="secondary">Back to home</Button>
        </div>
      </div>
    </main>
  );
}
