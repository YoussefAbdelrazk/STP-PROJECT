'use server';

import { callAPI } from '@/lib/utils/config';

export const exampleAction = async () => {
  const response = await callAPI('POST', '/api/example', {
    name: 'John Doe',
  });
  return response;
};
