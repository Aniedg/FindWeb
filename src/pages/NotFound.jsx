import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="legal">
      <div className="container">
        <div className="panel">
          <h1 style={{ marginTop: 0 }}>Page not found</h1>
          <p>
            That page doesn’t exist. Go back to the <Link to="/">homepage</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}


