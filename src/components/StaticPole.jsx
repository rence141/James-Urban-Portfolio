/**
 * CSS barber pole — used while the WebGL scene loads, when WebGL is
 * unavailable, and for reduced-motion visitors.
 */
export default function StaticPole({ className = '', style, label }) {
  return (
    <div
      className={`pole ${className}`.trim()}
      style={style}
      role="img"
      aria-label={label || 'Monochrome barber pole with chrome caps'}
    >
      <span className="pole__finial" aria-hidden="true" />
      <span className="pole__cap pole__cap--top" aria-hidden="true" />
      <span className="pole__body" aria-hidden="true">
        <span className="pole__stripes" />
        <span className="pole__glass" />
      </span>
      <span className="pole__cap pole__cap--bottom" aria-hidden="true" />
    </div>
  );
}
