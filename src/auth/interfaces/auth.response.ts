import type { User } from '@/interfaces/user-interface';

// Works with Login, Register, CheckStatus
export interface AuthResponse {
  user: User;
  token: string;
}
