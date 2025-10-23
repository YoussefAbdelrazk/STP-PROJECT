'use client';

import { getQueryClient } from '@/lib/utils/query';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, createElement } from 'react';

interface IProps {
  children: ReactNode;
}

function QueryProvider({ children }: IProps) {
  const queryClient = getQueryClient();
  return createElement(QueryClientProvider, { client: queryClient }, children);
}

export default QueryProvider;
