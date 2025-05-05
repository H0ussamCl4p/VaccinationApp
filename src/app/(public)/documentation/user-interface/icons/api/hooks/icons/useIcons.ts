import { useQuery } from '@tanstack/react-query';
import { iconsApi } from '../../iconsApi';

export const getIconsQueryKey = (url: string) => ['icons', url];

export const useIcons = (url: string) => {
	return useQuery({
		queryFn: () => iconsApi.getIcons(url),
		queryKey: getIconsQueryKey(url)
	});
};
