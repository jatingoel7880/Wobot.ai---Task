import axios from "axios";

const WOBOT_ENDPOINT = import.meta.env.VITE_WOBOT_ENDPOINT;
const WOBOT_API_TOKEN = import.meta.env.VITE_WOBOT_API_TOKEN;

export async function fetchCameras() {
  if (!WOBOT_API_TOKEN) {
    throw new Error("WOBOT_API_TOKEN is not configured");
  }

  const response = await axios.get(WOBOT_ENDPOINT, {
    headers: {
      Authorization: `Bearer ${WOBOT_API_TOKEN}`,
      "Content-Type": "application/json",
    },
  });

  return response.data?.data ?? [];
}

export async function updateCameraStatus(id, status) {
  if (!WOBOT_API_TOKEN) {
    throw new Error("WOBOT_API_TOKEN is not configured");
  }

  const response = await axios.put(
    "https://api-app-staging.wobot.ai/app/v1/update/camera/status",
    { id, status },
    {
      headers: {
        Authorization: `Bearer ${WOBOT_API_TOKEN}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
}
