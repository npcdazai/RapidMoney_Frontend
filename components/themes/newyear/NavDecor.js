import "./newyear.css";

/**
  * Fairy lights along the top edge of the header, alternating violet and amber.
  * Every fourth bulb shares a layer, so the string twinkles out of step with
  * only four opacity animations.
  */
export default function NavDecor() {
  return (
    <div aria-hidden="true" className="ny-nav">
      <span className="ny-wire" />
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={`ny-bulbs ${i % 2 ? "ny-bulbs--amber" : ""}`} style={{ "--i": i }} />
      ))}
    </div>
  );
}
