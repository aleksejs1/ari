import { useMutation } from '@tanstack/react-query'

// import { changePassword } from '../api/changePassword' -> actually keep changePassword import
import { changePassword, type ChangePasswordPayload } from '../api/changePassword'

export const useChangePassword = () => {
  return useMutation({
    mutationFn: (data: ChangePasswordPayload) => {
      return changePassword(data)
    },
  })
}
