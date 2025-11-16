import { tokenService } from "@/lib/auth/utils";
import {
  UserCreate,
  UserResponse,
  Token,
  EmailVerificationRequest,
  ApiError,
  ApiResponse,
  PasswordResetRequest,
  PasswordResetConfirm,
} from "@/lib/auth/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_PULSE_API_URL;

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || `Something went wrong! Please try again.`);
  }

  return await response.json();

  // if (result.success !== undefined && result.data !== undefined) {
  //   return result.data;
  // }

  // return result;
}

export const authService = {
  async register(userData: UserCreate): Promise<UserResponse> {
    const response = await fetch(`${API_BASE_URL}/auth-ms/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    return handleResponse<UserResponse>(response);
  },

  async verifyEmail(
    verificationData: EmailVerificationRequest
  ): Promise<Token> {
    const response = await fetch(`${API_BASE_URL}/auth-ms/verify-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(verificationData),
      // credentials: 'include'
    });

    return handleResponse<Token>(response);
  },

  async login(credentials: {
    email: string;
    password: string;
  }): Promise<Token> {
    // const formData = new URLSearchParams();
    // formData.append('username', credentials.email);
    // formData.append('password', credentials.password);

    const response = await fetch(`${API_BASE_URL}/auth-ms/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });

    return handleResponse<Token>(response);
  },

  async requestPasswordReset(
    email: string,
    resetUrl: string
  ): Promise<ApiResponse> {
    const response = await fetch(
      `${API_BASE_URL}/auth-ms/request-password-reset`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          reset_url: resetUrl,
        }),
      }
    );

    return handleResponse<ApiResponse>(response);
  },

  async signEmail(email: string): Promise<{ token: string }> {
    const response = await fetch(
      `${API_BASE_URL}/auth-ms/sign-email?email=${encodeURIComponent(email)}`
    );
    return handleResponse<{ token: string }>(response);
  },

  async unpackEmail(token: string): Promise<{ email: string }> {
    console.log('Attempting to unpack email with token:', token);
    const url = `${API_BASE_URL}/auth-ms/unpack-email?token=${encodeURIComponent(token)}`;
    console.log('Unpack email URL:', url);
    
    const response = await fetch(url);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Unpack email error:', {
        status: response.status,
        statusText: response.statusText,
        body: errorText
      });
      
      // Fallback: try to decode JWT manually
      try {
        const manualEmail = decodeJWTEmail(token);
        if (manualEmail) {
          console.log('Using manual JWT decode as fallback, email:', manualEmail);
          return { email: manualEmail };
        }
      } catch (fallbackError) {
        console.error('Manual JWT decode also failed:', fallbackError);
      }
      
      throw new Error(`Failed to verify invitation token: ${response.status} ${response.statusText}`);
    }
    
    return handleResponse<{ email: string }>(response);
  },

  async resetPassword(resetData: PasswordResetConfirm): Promise<ApiResponse> {
    const response = await fetch(`${API_BASE_URL}/auth-ms/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: resetData.email,
        token: resetData.token,
        password: resetData.password,
      }),
    });
    return handleResponse<ApiResponse>(response);
  },

  async refreshToken(): Promise<Token> {
    const refreshToken = tokenService.getRefreshToken();

    const response = await fetch(`${API_BASE_URL}/auth-ms/refresh`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${refreshToken}`,
        "Content-Type": "application/json",
      },
    });

    return handleResponse<Token>(response);
  },

  async checkAuthStatus() {
    const accessToken = tokenService.getAccessToken();

    if (!accessToken) {
      throw new Error("No access token found");
    }

    const response = await fetch(`${API_BASE_URL}/auth-ms/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Authentication failed");
    }

    return handleResponse<UserResponse>(response);
  },
};

function decodeJWTEmail(token: string): string | null {
  try {
    // JWT format: header.payload.signature
    const parts = token.split('.');
    if (parts.length !== 3) {
      return null;
    }
    
    // Decode base64 payload
    const payload = parts[1];
    const decodedPayload = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const payloadObj = JSON.parse(decodedPayload);
    
    return payloadObj.email || null;
  } catch (error) {
    console.error('Error decoding JWT manually:', error);
    return null;
  }
}
