import React, { useEffect, useState } from "react";
import "./style.css";
import { HeaderSection } from "./components/HeaderSection";
import { FiltersSection } from "./components/FiltersSection";
import { CameraTable } from "./components/CameraTable";
import { fetchCameras, updateCameraStatus } from "./api";



function useCameras() {
  const [cameras, setCameras] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadCameras = async () => {
    setLoading(true);
    try {
      const data = await fetchCameras();
      console.log("AFTER fetchCameras →", data);
      setCameras(Array.isArray(data) ? data : (data?.cameras || []));
    } catch (error) {
      console.error("Error fetching cameras:", error);
      setCameras([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCameras();
  }, []);

  console.log("useCameras →", cameras);

  return { cameras, setCameras, refreshCameras: loadCameras };
}


export default function Page() {
  const { cameras, setCameras, refreshCameras } = useCameras();
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const handleToggleSelect = (id) => {
    setCameras((previous) =>
      previous.map((camera) =>
        camera.id === id ? { ...camera, selected: !camera.selected } : camera
      )
    );
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await updateCameraStatus(id, newStatus);
      await refreshCameras();
    } catch (error) {
      console.error("Error updating camera status:", error);
    }
  };

  const handleDeleteCamera = (id) => {
    setCameras((previous) => previous.filter((camera) => camera.id !== id));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const locations = [
    ...new Set(cameras.map((c) => c.location).filter(Boolean)),
  ];

  const filteredCameras = cameras.filter((camera) => {
    const searchFields = ["name", "location", "model", "resolution", "status"];
    const matchesSearch =
      !normalizedQuery ||
      searchFields.some((field) =>
        (camera[field] || "").toLowerCase().includes(normalizedQuery)
      );

    const matchesLocation =
      !locationFilter || camera.location === locationFilter;
    const matchesStatus = !statusFilter || camera.status === statusFilter;

    return matchesSearch && matchesLocation && matchesStatus;
  });

  return (
    <div className="page">
      <main className="main">
        <HeaderSection
          title="Cameras"
          description="Manage your cameras here."
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <FiltersSection
          locations={locations}
          locationFilter={locationFilter}
          onLocationChange={setLocationFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
        />
        <CameraTable
          cameras={filteredCameras}
          onToggleSelect={handleToggleSelect}
          onStatusUpdate={handleStatusUpdate}
          onDelete={handleDeleteCamera}
        />
      </main>
    </div>
  );
}
