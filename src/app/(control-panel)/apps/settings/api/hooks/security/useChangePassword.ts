import { useMutation } from '@tanstack/react-query';
import { settingsApiService } from '../../services/settingsApiService';

export function useChangePassword() {
  return useMutation({
    mutationFn: settingsApiService.changePassword,
  });
}
