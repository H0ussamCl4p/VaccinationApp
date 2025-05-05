import { useQuery } from '@tanstack/react-query';
import { projectApi } from '../../projectApi';

const queryKey = ['projectDashboardApp', 'projects'];

export const useGetProjects = () => {
	return useQuery({
		queryFn: projectApi.getProjects,
		queryKey
	});
};
