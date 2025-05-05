import { useQuery } from '@tanstack/react-query';
import { profileApi } from '../profileApi';

export const profileMediaItemsQueryKey = ['profile', 'media-items'];

export const useProfileMediaItems = () => {
	return useQuery({
		queryFn: profileApi.getMediaItems,
		queryKey: profileMediaItemsQueryKey
	});
};
