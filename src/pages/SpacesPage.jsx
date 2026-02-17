import { useMemo, useState } from "react";

const sampleSpaces = [
  { title: "Telling Time", created: "10 months ago", modified: "a month ago" },
  { title: "6th Grade Remote Learning Assignment", created: "2 months ago", modified: "a month ago" },
  { title: "1st Grade Remote Learning Assignment", created: "a month ago", modified: "a month ago" },
  { title: "Pizza Party", created: "3 months ago", modified: "a month ago" },
  { title: "Solving Systems of Equations - Lesson Plan", created: "a month ago", modified: "a month ago" },
  { title: "Scatter Plots With Line of Best Fit", created: "a month ago", modified: "a month ago" },
  { title: "Factoring Trinomials", created: "8 months ago", modified: "a month ago" },
];

export default function SpacesPage() {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("Date Updated (Descending)");

  const filtered = useMemo(() => {
    const base = sampleSpaces.filter((s) =>
      s.title.toLowerCase().includes(q.trim().toLowerCase())
    );
    // Fake sort (UI only)
    return base;
  }, [q]);

  return (
    <div className="page-card" data-px-id="spaces-page">
      <div className="page-header d-flex align-items-center justify-content-between">
        <div data-px-id="spaces-breadcrumb">
          <span className="fw-semibold text-dark">My Spaces</span>
        </div>

        <div className="d-flex align-items-center gap-2" data-px-id="spaces-sortbar">
          <span style={{ fontSize: 12 }}>Arrange By:</span>
          <select
            className="form-select form-select-sm"
            style={{ width: 220 }}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            data-px-id="spaces-sort"
          >
            <option>Date Updated (Descending)</option>
            <option>Date Updated (Ascending)</option>
            <option>Date Created (Descending)</option>
            <option>Date Created (Ascending)</option>
            <option>Title (A-Z)</option>
            <option>Title (Z-A)</option>
          </select>
        </div>
      </div>

      <div className="spaces-wrap">
        <div className="row g-3 align-items-start">
          {/* Left rail */}
          <div className="col-12 col-lg-3">
            <input
              className="search-input"
              placeholder="Search spaces..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              data-px-id="spaces-search"
            />

            <div className="mt-3">
              <button
                className="btn btn-outline-primary small-pill-btn"
                data-px-id="spaces-filter-tag"
                onClick={() => alert("Demo only: open tag filter")}
              >
                Filter by tag
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="col-12 col-lg-9">
            <div className="row g-3">
              {/* New Space tile */}
              <div className="col-12 col-md-6 col-xl-4">
                <div
                  className="new-space rounded-3"
                  role="button"
                  tabIndex={0}
                  data-px-id="new-space-tile"
                  onClick={() => alert("Demo only: create new space")}
                >
                  <div className="text-center">
                    <div className="plus">＋</div>
                    <div className="fw-semibold">New Space</div>
                  </div>
                </div>
              </div>

              {filtered.map((s) => (
                <div className="col-12 col-md-6 col-xl-4" key={s.title}>
                  <div className="space-tile" data-px-id="space-card">
                    <div className="space-thumb" data-px-id="space-thumb">
                      Preview
                    </div>

                    <div className="space-body">
                      <div
                        className="space-title"
                        data-px-id="space-title"
                        onClick={() => alert(`Demo only: open "${s.title}"`)}
                      >
                        {s.title}
                      </div>

                      <div className="space-meta" data-px-id="space-meta">
                        <div>Created: {s.created}</div>
                        <div>Modified: {s.modified}</div>
                      </div>

                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          data-px-id="space-add-tag"
                          onClick={() => alert("Demo only: add tag")}
                        >
                          Add tag +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filtered.length === 0 && (
                <div className="col-12">
                  <div className="text-muted py-4" data-px-id="spaces-empty">
                    No spaces match your search.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
