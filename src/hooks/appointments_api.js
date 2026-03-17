
const BASE_URL = "https://cmsback.sampaarsh.cloud";

const getHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token && { Authorization: `Bearer ${token}` }),
});


export const bookAppointment = async (token, appointmentData) => {
  const res = await fetch(`${BASE_URL}/appointments`, {
    method: "POST",
    headers: getHeaders(token),
    body: JSON.stringify(appointmentData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to book appointment");
  return data;
};

export const getMyAppointments = async (token) => {
  const res = await fetch(`${BASE_URL}/appointments/my`, { headers: getHeaders(token) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch appointments");
  return data;
};

export const getAppointmentById = async (token, id) => {
  const res = await fetch(`${BASE_URL}/appointments/${id}`, { headers: getHeaders(token) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch appointment");
  return data;
};