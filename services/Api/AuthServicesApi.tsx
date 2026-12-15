import api from "@/services/apiClient";
import { getErrorCode, getErrorMessage } from "@/services/Api/getErrorMessage";
import type {
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  meResponse,
  RegisterRequest,
  RegisterResponse,
  VerifyEmailRequest,
  VerifyEmailResponse,
  ResendVerificationOtpRequest,
  ResendVerificationOtpResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  VerifyResetOtpRequest,
  VerifyResetOtpResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  UpdateRoleRequest,
  UpdateRoleResponse,
} from "@/services/types/AuthServicesTypes";

export async function loginUser(body: LoginRequest) {
  try {
    const { data } = await api.post<LoginResponse>("/api/login", body);
    return data;
  } catch (error) {
    if (getErrorCode(error) === "EMAIL_NOT_VERIFIED") {
      throw new Error(getErrorMessage(error) || "Email not verified");
    }
    throw new Error(getErrorMessage(error) || "Invalid email or password");
  }
}

export async function registerUser(body: RegisterRequest) {
  try {
    const { data } = await api.post<RegisterResponse>("/api/register", body);
    return data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error) || "Registration failed. Try again.",
    );
  }
}

export async function verifyEmail(body: VerifyEmailRequest) {
  try {
    const { data } = await api.post<VerifyEmailResponse>(
      "/api/verify-email",
      body,
    );
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error) || "Invalid or expired OTP");
  }
}

export async function resendVerificationOtp(
  body: ResendVerificationOtpRequest,
) {
  try {
    const { data } = await api.post<ResendVerificationOtpResponse>(
      "/api/resend-otp",
      body,
    );
    return data;
  } catch (error) {
    throw new Error(
      getErrorMessage(error) || "Failed to resend OTP. Try again.",
    );
  }
}

export async function forgotPassword(body: ForgotPasswordRequest) {
  try {
    const { data } = await api.post<ForgotPasswordResponse>(
      "/api/forgot-password",
      body,
    );
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error) || "Failed to send OTP. Try again.");
  }
}

export async function verifyResetOtp(body: VerifyResetOtpRequest) {
  try {
    const { data } = await api.post<VerifyResetOtpResponse>(
      "/api/verify-reset-otp",
      body,
    );
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error) || "Invalid or expired OTP");
  }
}

export async function resetPassword(body: ResetPasswordRequest) {
  try {
    const { data } = await api.post<ResetPasswordResponse>(
      "/api/reset-password",
      body,
    );
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error) || "Failed to reset password");
  }
}

export async function logoutUser() {
  try {
    const { data } = await api.delete<LogoutResponse>("/api/logout");
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error) || "Logout failed");
  }
}

export async function getMe() {
  try {
    const { data } = await api.get<meResponse>("/api/me");
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error) || "Failed to load your account");
  }
}

export async function updateMyRole(body: UpdateRoleRequest) {
  try {
    const { data } = await api.patch<UpdateRoleResponse>("/api/me/role", body);
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error) || "Failed to switch role");
  }
}

export async function refreshToken() {
  try {
    const { data } = await api.post("/api/refresh");
    return data;
  } catch (error) {
    throw new Error(getErrorMessage(error) || "Failed to refresh session");
  }
}
