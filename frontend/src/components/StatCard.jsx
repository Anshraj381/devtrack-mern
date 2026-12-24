
export default function StatCard({
  title,
  value,
  icon: Icon,
  tone = 'indigo',
}) {
  return (
    <article className="stat-card">
      <div className="stat-card-header">
        <span>{title}</span>

        <div className={`stat-icon ${tone}`}>
          <Icon size={21} aria-hidden="true" />
        </div>
      </div>

      <strong className="stat-value">
        {value}
      </strong>
    </article>
  );
}
