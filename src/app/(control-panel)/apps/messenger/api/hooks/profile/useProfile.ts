import { useQuery } from '@tanstack/react-query';
import { messengerApi } from '../../messengerApi';

export const profileQueryKey = ['messenger', 'profile'] as const;

export function useProfile() {
	return useQuery({
		queryFn: messengerApi.profile.get,
		queryKey: profileQueryKey
	});
}
