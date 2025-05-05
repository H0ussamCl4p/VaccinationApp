import { useMutation, useQueryClient } from '@tanstack/react-query';
import { messengerApi } from '../../messengerApi';
import { profileQueryKey } from './useProfile';

export function useUpdateProfile() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: messengerApi.profile.update,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: profileQueryKey });
		}
	});
}
