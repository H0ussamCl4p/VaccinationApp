import { useQuery } from '@tanstack/react-query';
import { profileApi } from '../profileApi';

export const profileAboutQueryKey = ['profile', 'about'];

export const useProfileAbout = () => {
	return useQuery({
		queryFn: profileApi.getAbout,
		queryKey: profileAboutQueryKey
	});
};
