import { useQuery } from '@tanstack/react-query';
import { profileApi } from '../profileApi';

export const profilePostsQueryKey = ['profile', 'posts'];

export const useProfilePosts = () => {
	return useQuery({
		queryFn: profileApi.getPosts,
		queryKey: profilePostsQueryKey
	});
};
