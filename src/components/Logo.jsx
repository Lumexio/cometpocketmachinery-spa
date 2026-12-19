// The CPM artwork with a real transparent background (blue strokes, gold traces). `small` is the nav mark.
export default function Logo({ small = false, alt = 'Comet Pocket Machinery', className = '' }) {
  return small
    ? <img className={className} src="/cpm-mark.webp" alt={alt} width="160" height="94" />
    : <img className={className} src="/cpm-logo.webp" alt={alt} width="960" height="566" />;
}
