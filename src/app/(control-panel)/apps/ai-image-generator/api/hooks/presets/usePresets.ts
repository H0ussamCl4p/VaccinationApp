import { useQuery } from '@tanstack/react-query';
import { aiImageGenApi } from '../../aiImageGenApi';

export const presetsQueryKey = ['aiImageGen', 'presets'];

export const usePresets = () => {
	return useQuery({
		queryKey: presetsQueryKey,
		queryFn: aiImageGenApi.getPresets
	});
};
