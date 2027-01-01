import "./newyear-gold.css";

/** A fine gold thread with small gold and green lights along the header. */
export default function NavDecor() {
  return (
    <div aria-hidden="true" className="yg-nav">
      <span className="yg-thread" />
      {[0, 1, 2].map((i) => (
        <span key={i} className={`yg-lights ${i === 1 ? "yg-lights--green" : ""}`} style={{ "--i": i }} />
      ))}
    </div>
  );
}
