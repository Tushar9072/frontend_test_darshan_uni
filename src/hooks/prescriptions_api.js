const BASE_URL = "https://cmsback.sampaarsh.cloud";

const getHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token && { Authorization: `Bearer ${token}` }),
});

export const getMyPrescriptions = async (token) => {
  const res = await fetch(`${BASE_URL}/prescriptions/my`, { headers: getHeaders(token) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch prescriptions");
  return data;
};

export const addPrescription = async (token, appointmentId, prescriptionData) => {
  const res = await fetch(`${BASE_URL}/prescriptions/${appointmentId}`, {
    method: "POST",
    headers: getHeaders(token),
    body: JSON.stringify(prescriptionData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add prescription");
  return data;
};
