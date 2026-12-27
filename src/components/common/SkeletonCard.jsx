export default function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#E5E5EA] bg-white p-5">
      <div className="mb-4 aspect-square w-full rounded-xl bg-[#F5F5F7]" />
      <div className="h-3 w-20 rounded bg-[#E8E8ED]" />
      <div className="mt-2 h-5 w-3/4 rounded bg-[#E8E8ED]" />
      <div className="mt-3 h-4 w-1/3 rounded bg-[#E8E8ED]" />
      <div className="mt-5 flex items-center justify-between border-t border-[#E5E5EA] pt-3">
        <div className="h-4 w-16 rounded bg-[#E8E8ED]" />
        <div className="h-8 w-24 rounded-full bg-[#E8E8ED]" />
      </div>
    </div>
  );
}
