import { Link } from "react-router-dom";

export default function GenericPage({ title, icon }) {
  return (
    <div className="page-card" data-px-id="generic-page">
      <div className="page-header d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <i className={`bi ${icon}`} />
          <span className="fw-semibold text-dark">{title}</span>
        </div>

        <Link to="/spaces" className="btn btn-sm btn-outline-primary" data-px-id="back-to-spaces">
          Back to Spaces
        </Link>
      </div>

      <div className="p-4">
        <div className="text-muted" data-px-id="generic-empty">
          Demo shell page. Add any UI you want here (tables, filters, detail view, etc.).
        </div>

        <div className="mt-3 d-flex gap-2 flex-wrap">
          <button
            className="btn btn-primary"
            data-px-id="generic-primary-cta"
            onClick={() => alert("Demo only")}
          >
            Primary action
          </button>
          <button
            className="btn btn-outline-secondary"
            data-px-id="generic-secondary-cta"
            onClick={() => alert("Demo only")}
          >
            Secondary action
          </button>
        </div>
      </div>
    </div>
  );
}
