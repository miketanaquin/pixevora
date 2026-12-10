import { GallerySkeleton } from "@/components/explorer";
export default function Loading() {
  return (
    <div className="wrap inner-page">
      <p className="eyebrow ruled">Opening the journal</p>
      <GallerySkeleton />
    </div>
  );
}
