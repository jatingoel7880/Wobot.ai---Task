import React, { useState, useEffect } from "react";
import "../style.css";
import { Pagination } from "./Pagination";

function getHealthColor(grade) {
  if (grade === "A") return "#029262";
  if (grade === "B" || grade === "C") return "#FF7E17";
  return "#CED4DA";
}

function CameraRow({ camera, onToggleSelect, onStatusUpdate, onDelete }) {
  const isActive = camera.status === "Active";

  return (
    <div className="cameraRow">
      <div className="cellCheckbox">
        <input
          type="checkbox"
          checked={camera.selected || false}
          onChange={() => onToggleSelect(camera.id)}
          className="rowCheckbox"
        />
      </div>

      <div className="cellName">
        <div className="nameTop">
          <span
            className="statusDot"
            style={{
              backgroundColor: camera?.current_status ? "#029262" : "#DC3545",
            }}
          />
          <span className="cameraNameText">{camera.name}</span>
          {camera.hasWarning && (
            <img src="warning.svg" alt="Warning" width={16} height={16} />
          )}
        </div>
        <div className="nameSecondary">{camera.device_type || ""}</div>
      </div>

      <div className="cellHealth">
        {camera.health?.cloud && (
          <div className="healthIndicator">
            <img
              className="healthIcon"
              src="/Cloud.svg"
              alt="Cloud health"
              width={16}
              height={16}
            />
            <div
              className="healthGradeCircle"
              style={{
                borderColor: getHealthColor(camera.health.cloud),
              }}
            >
              {camera.health.cloud || "-"}
            </div>
          </div>
        )}

        {camera.health?.device && (
          <div className="healthIndicator">
            <img
              className="healthIcon"
              src="/Edge.svg"
              alt="Device health"
              width={16}
              height={16}
            />
            <div
              className="healthGradeCircle"
              style={{
                borderColor: getHealthColor(camera.health.device),
              }}
            >
              {camera.health.device || "-"}
            </div>
          </div>
        )}
      </div>

      <div className="cellLocation">{camera.location || "N/A"}</div>

      <div className="cellRecorder">{camera.recorder || "N/A"}</div>

      <div className="cellTasks">
        {camera.tasks ? `${camera.tasks} Tasks` : "N/A"}
      </div>

      <span
        className={`statusBadge ${
          isActive ? "statusBadgeActive" : "statusBadgeInactive"
        }`}
      >
        {camera.status}
      </span>

      <div className="cellActions">
        <button
          className="iconButton"
          onClick={() =>
            onStatusUpdate &&
            onStatusUpdate(camera.id, isActive ? "Inactive" : "Active")
          }
          title={isActive ? "Deactivate Camera" : "Activate Camera"}
        >
          <img
            src={isActive ? "/Deactivate.svg" : "/Online.svg"}
            alt={isActive ? "Deactivate" : "Activate"}
            width={isActive ? 24 : 15}
            height={isActive ? 24 : 15}
          />
        </button>
        <button
          className="iconButton"
          onClick={() => onDelete && onDelete(camera.id)}
          title="Delete Camera"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: "#545454" }}
          >
            <path d="M3 6h18"></path>
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </div>
  );
}

export function CameraTable({ cameras, onToggleSelect, onStatusUpdate, onDelete }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    setCurrentPage(1);
  }, [cameras]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCameras = cameras.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <section className="cameraList">
      <div className="table">
        <div className="tableHeader">
          <div className="cellCheckbox">
            <input
              type="checkbox"
              className="headerCheckbox"
              aria-label="Select all cameras"
            />
          </div>
          <div>NAME</div>
          <div>HEALTH</div>
          <div>LOCATION</div>
          <div>RECORDER</div>
          <div>TASKS</div>
          <div>STATUS</div>
          <div>ACTIONS</div>
        </div>

        <div className="tableBody">
          {currentCameras.map((camera) => (
            <CameraRow
              key={camera.id}
              camera={camera}
              onToggleSelect={onToggleSelect}
              onStatusUpdate={onStatusUpdate}
              onDelete={onDelete}
            />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalItems={cameras.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
        />
      </div>
    </section>
  );
}
