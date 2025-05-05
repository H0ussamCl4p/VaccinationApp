import { useQuery } from '@tanstack/react-query';
import { profileApi } from '../profileApi';

export const profileActivitiesQueryKey = ['profile', 'activities'];

export const useProfileActivities = () => {
	return useQuery({
		queryFn: profileApi.getActivities,
		queryKey: profileActivitiesQueryKey
	});
};
