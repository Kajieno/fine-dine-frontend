export default function Card({ title, children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {title ? <div className="card-header"><h2>{title}</h2></div> : null}
      <div className="card-body">{children}</div>
    </div>
  );
}
