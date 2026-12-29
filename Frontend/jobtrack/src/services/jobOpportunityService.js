import { api } from "../Components/auth/authService";

export const saveOpportunity = async (jobData) => {
  const response = await api.post("/jobtrack/opportunities/save", jobData);
  return response.data.data;
};

export const searchOpportunity = async ({
  keyword = "",
  status = "",
  page = 0,
  size = 5,
}) => {
  const response = await api.get("/jobtrack/opportunities/search", {
    params: { keyword, status, page, size },
  });
  return response.data.data;
};

export const getOpportunityById = async (id) => {
  const response = await api.get(`/jobtrack/opportunities/${id}`);
  return response.data.data;
};
export const deleteOpportunity = async (id) => {
  const response = await api.delete(`/jobtrack/opportunities/delete/${id}`);

  return response.data;
};

export const updateOpportunity = async (id, jobData) => {
  const response = await api.put(
    `/jobtrack/opportunities/update/${id}`,
    jobData,
  );

  return response.data.data;
};

export const getAllOpportunity = async () => {
  const response = await api.get(`/jobtrack/opportunities/getAll`);

  return response.data.data;
};
