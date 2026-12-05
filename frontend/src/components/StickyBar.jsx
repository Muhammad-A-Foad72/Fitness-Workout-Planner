export default function StickyBar({ children }) {
  return (
    <>
      <div className="h-16 xl:hidden" aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-10 flex gap-3 border-t border-line bg-surface px-4 py-3 lg:left-64 xl:hidden">
        {children}
      </div>
    </>
  );
}
