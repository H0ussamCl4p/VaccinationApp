import { useQuery } from '@tanstack/react-query';
import { profileApi } from '../profileApi';

export const profileAlbumsQueryKey = ['profile', 'albums'];

export const useProfileAlbums = () => {
	return useQuery({
		queryFn: profileApi.getAlbums,
		queryKey: profileAlbumsQueryKey
	});
};
