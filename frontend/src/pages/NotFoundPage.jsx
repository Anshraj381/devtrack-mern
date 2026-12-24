
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section
      className="message-panel"
      aria-labelledby="not-found-heading"
    >
      <h1 id="not-found-heading">
        Page not found
      </h1>

      <p>
        Check the address or return to the dashboard.
      </p>

      <Link className="button-link" to="/">
        Back to dashboard
      </Link>
    </section>
  );
}
