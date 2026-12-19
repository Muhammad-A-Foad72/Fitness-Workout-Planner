export default function Loading() {
  return <div role="status" className="flex items-center justify-center gap-3 p-10">
    <span className="size-5 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin" />
    Loading…
  </div>;
}
