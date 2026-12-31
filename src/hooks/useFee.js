// hooks/useFee.js
import { useQuery } from '@tanstack/react-query';
import api from '../lib/axiosInstance';

export const useFee = () => {
  const { data } = useQuery({
    queryKey: ['fee'],
    queryFn: async () => (await api.get('/api/fee')).data,
    staleTime: 60 * 1000,
  });
  const rate = data?.rate; // undefined selama memuat, jangan diberi angka tebakan
  return {
    rate,
    label: rate == null ? '…' : `${(rate * 100).toLocaleString('id-ID')}%`,
    upcoming: data?.upcoming,
  };
};