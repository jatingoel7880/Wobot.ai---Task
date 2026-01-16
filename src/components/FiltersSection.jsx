import React from "react";
import "../style.css";

export function FiltersSection({
  locations = [],
  locationFilter,
  onLocationChange,
  statusFilter,
  onStatusChange,
}) {
  return (
    <section className="filters">
      <div className="filterButton" style={{ position: "relative" }}>
        <span className="filterContent">
          <img src="/location.svg" alt="Location" width={16} height={16} />
          <span className="filterLabel">{locationFilter || "Location"}</span>
        </span>
        {/* <div style={{width: "24px", height: "24px"}}> */}
        <img
          src="/Vector.svg"
          alt="Dropdown"
          width={12.72800064086914}
          height={7.7779998779296875}
          style={{ top: 8.22, left: 5.64 }}
        />
        {/* </div> */}

        <select
          value={locationFilter}
          onChange={(e) => onLocationChange(e.target.value)}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: 0,
            cursor: "pointer",
          }}
        >
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="filterButton" style={{ position: "relative" }}>
        <span className="filterContent">
          <img src="/rss_feed.svg" alt="Status" width={16} height={16} />
          <span className="filterLabel">{statusFilter || "Status"}</span>
        </span>
        <img
          src="/Vector.svg"
          alt="Dropdown"
          width={12.72800064086914}
          height={7.7779998779296875}
          style={{ top: 8.22, left: 5.64 }}
        />
        <select
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: 0,
            cursor: "pointer",
          }}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
    </section>
  );
}
