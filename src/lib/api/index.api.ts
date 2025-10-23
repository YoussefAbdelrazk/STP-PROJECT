import { callAPI } from "../utils/config";

// example API call
export const getIndex = async () => {
  const response = await callAPI('GET', '/api/index');
  return response;
};
