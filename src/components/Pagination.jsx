import React from "react";
import "../style.css";

export function Pagination({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const createPageSizes = (total) => {
    if (!total) {
      return [10];
    }

    const sizes = [];
    const step = 10;

    for (let value = step; value <= total; value += step) {
      sizes.push(value);
    }

    if (sizes[sizes.length - 1] !== total) {
      sizes.push(total);
    }

    return sizes;
  };

  const effectivePageSizes = createPageSizes(totalItems);

  const handlePageSizeChange = (event) => {
    const newSize = Number(event.target.value);
    onItemsPerPageChange(newSize);
    onPageChange(1);
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handleFirst = () => {
    onPageChange(1);
  };

  const handleLast = () => {
    onPageChange(totalPages);
  };

  return (
    <div className="pagination">
      <div className="paginationInner">
        <div className="paginationPageSize" style={{ position: "relative" }}>
          <span className="paginationPageSizeValue">{itemsPerPage}</span>
          <img
            src="/drop-pagination.svg"
            alt="Pagination Dropdown"
            width={4.57}
            height={8}
          />
          <select
            value={itemsPerPage}
            onChange={handlePageSizeChange}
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
            {effectivePageSizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <span className="paginationInfo">
          {totalItems > 0 ? `${startItem}-${endItem} of ${totalItems}` : "0-0 of 0"}
        </span>

        <div className="paginationActions">
          <button
            className="paginationButton"
            aria-label="First page"
            onClick={handleFirst}
            disabled={currentPage === 1}
            style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
          >
            <img
              src="/arrow left-left.svg"
              alt="Arrow Left"
              width={11.014892578125}
              height={12}
            />
          </button>

          <button
            className="paginationButton"
            aria-label="Previous page"
            onClick={handlePrevious}
            disabled={currentPage === 1}
            style={{ opacity: currentPage === 1 ? 0.5 : 1 }}
          >
            <img
              src="/arrow left.svg"
              alt="Arrow Left"
              width={6.857143878936768}
              height={12}
            />
          </button>

          <button
            className="paginationButton"
            aria-label="Next page"
            onClick={handleNext}
            disabled={currentPage === totalPages || totalPages === 0}
            style={{ opacity: currentPage === totalPages || totalPages === 0 ? 0.5 : 1 }}
          >
            <img
              src="/arrow right.svg"
              alt="Arrow Right"
              width={6.857143878936768}
              height={12}
            />
          </button>

          <button
            className="paginationButton"
            aria-label="Last page"
            onClick={handleLast}
            disabled={currentPage === totalPages || totalPages === 0}
            style={{ opacity: currentPage === totalPages || totalPages === 0 ? 0.5 : 1 }}
          >
            <img
              src="/arrow right-right.svg"
              alt="Arrow Right Right"
              width={11.014892578125}
              height={12}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
