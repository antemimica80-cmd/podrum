// Stand-in for the design's droppable <image-slot> — a styled placeholder
// block in the same "plate" treatment, since there's no real photo library
// to wire up here.
export default function ImageSlot({ label, style, radius, className = '' }) {
  return (
    <div
      className={`plate ${className}`}
      style={{ borderRadius: radius, ...style }}
    >
      {label ? <span>{label}</span> : null}
    </div>
  );
}
