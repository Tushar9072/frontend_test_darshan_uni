const BASE_URL = "https://cmsback.sampaarsh.cloud";

const getHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token && { Authorization: `Bearer ${token}` }),
});


export const getMyReports = async (token) => {
  const res = await fetch(`${BASE_URL}/reports/my`, { headers: getHeaders(token) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch reports");
  return data;
};

export const addReport = async (token, appointmentId, reportData) => {
  const res = await fetch(`${BASE_URL}/reports/${appointmentId}`, {
    method: "POST",
    headers: getHeaders(token),
    body: JSON.stringify(reportData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add report");
  return data;
};
