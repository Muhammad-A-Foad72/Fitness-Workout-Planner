import Logo from "./Logo";

export default function AuthShell({ brandTitle, brandText, preview, children }) {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <div className="grid min-h-dvh grid-cols-1 lg:grid-cols-2">
        <aside className="hidden flex-col justify-between bg-primary p-12 text-on-primary lg:flex" aria-labelledby="brand-title">
          <Logo textClass="text-3xl" />
          <div className="max-w-lg">
            <h2 id="brand-title" className="mb-5 font-display text-4xl leading-tight font-bold">
              {brandTitle}
            </h2>
            <p className="mb-10 text-lg">{brandText}</p>
            <div className="card text-ink shadow-xl">{preview}</div>
          </div>
          <p className="text-sm">© 2026 RepWise. All rights reserved.</p>
        </aside>
        <main id="main" className="flex items-center justify-center px-5 py-12 sm:px-8">
          <div className="card w-full max-w-md sm:p-10">
            <Logo textClass="text-2xl" className="mb-8 lg:hidden" />
            {children}
          </div>
        </main>
      </div>
    </>
  );
}
