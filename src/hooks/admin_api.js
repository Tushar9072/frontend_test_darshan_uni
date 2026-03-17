const BASE_URL = "https://cmsback.sampaarsh.cloud";

const getHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token && { Authorization: `Bearer ${token}` }),
});




export const getAdminClinic = async (token) => {
  const res = await fetch(`${BASE_URL}/admin/clinic`, { headers: getHeaders(token) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch clinic");
  return data;
};

export const getAdminUsers = async (token) => {
  const res = await fetch(`${BASE_URL}/admin/users`, { headers: getHeaders(token) });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch users");
  return data;
};

export const createAdminUser = async (token, userData) => {
  const res = await fetch(`${BASE_URL}/admin/users`, {
    method: "POST",
    headers: getHeaders(token),
    body: JSON.stringify(userData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to create user");
  return data;
};