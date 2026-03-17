const BASE_URL = "https://cmsback.sampaarsh.cloud";

const getHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token && { Authorization: `Bearer ${token}` }),
});
export const getDailyQueue = async (token, date) => {
  const res = await fetch(`${BASE_URL}/queue?date=${date}`, { headers: getHeaders(token) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch queue");
  return data;
};

export const updateQueueStatus = async (token, queueId, status) => {
  const res = await fetch(`${BASE_URL}/queue/${queueId}`, {
    method: "PATCH",
    headers: getHeaders(token),
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update status");
  return data;
};