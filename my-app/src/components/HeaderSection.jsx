import React from "react";
import "../style.css";

export function HeaderSection({
  title,
  description,
  searchQuery,
  onSearchChange,
}) {
  return (
    <>
      <img
        className="brandLogo"
        src="/brand-logo.svg"
        alt="Brand Logo"
        width={163}
        height={36}
      />

      <header className="header">
        <div className="headerText">
          <h1 className="pageTitle">{title}</h1>
          <p className="description">{description}</p>
        </div>

        <div className="searchBox">
          <input
            type="text"
            placeholder="search"
            className="searchInput"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
          />
          <button className="searchButton" aria-label="Search">
            <svg
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16.0381 14.6524L12.5068 11.1211C13.4386 9.93694 13.9491 8.48159 13.9619 6.98096C13.9619 3.3952 11.0667 0.5 7.48096 0.5C3.8952 0.5 1 3.3952 1 6.98096C1 10.5667 3.8952 13.4619 7.48096 13.4619C8.98159 13.4491 10.4369 12.9386 11.6211 12.0068L15.1524 15.5381C15.2643 15.65 15.4128 15.7122 15.5668 15.7122C15.7208 15.7122 15.8693 15.65 15.9812 15.5381C16.2119 15.3074 16.2119 14.9355 15.9812 14.7048L16.0381 14.6524ZM2.23809 6.98096C2.23809 4.08573 4.58573 1.73809 7.48096 1.73809C10.3762 1.73809 12.7238 4.08573 12.7238 6.98096C12.7238 9.87619 10.3762 12.2238 7.48096 12.2238C4.58573 12.2238 2.23809 9.87619 2.23809 6.98096Z"
                fill="#A0A0A0"
              />
            </svg>
          </button>
        </div>
      </header>
    </>
  );
}
