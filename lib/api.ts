const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface ApiResponse<T = any> {
  success?: boolean;
  data?: T;
  message?: string;
  timestamp?: string;
}

export interface ApiError {
  message: string;
  statusCode?: number;
  error?: string;
}

export class ApiRequestError extends Error {
  statusCode?: number;
  error?: string;

  constructor(message: string, statusCode?: number, error?: string) {
    super(message);
    this.name = 'ApiRequestError';
    this.statusCode = statusCode;
    this.error = error;
  }
}

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // Add auth token if available
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('access_token');
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }
  }

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    // Try to parse response as JSON
    let data: any;
    const contentType = response.headers.get('content-type');
    
    if (contentType?.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = { message: text };
    }

    // Handle error responses
    if (!response.ok) {
      const errorMessage = data.message || data.error || 'Request failed';
      throw new ApiRequestError(
        errorMessage,
        response.status,
        data.error
      );
    }

    return data;
  } catch (error) {
    // Network errors or parsing errors
    if (error instanceof ApiRequestError) {
      throw error;
    }
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new ApiRequestError(
        'Network error. Please check your connection.',
        0,
        'NETWORK_ERROR'
      );
    }

    throw new ApiRequestError(
      error instanceof Error ? error.message : 'An unexpected error occurred',
      0,
      'UNKNOWN_ERROR'
    );
  }
}

// Auth-specific API calls
export const authApi = {
  async login(userEmail: string, password: string) {
    return apiRequest<{
      id: string;
      name: string;
      userEmail: string;
      access_token: string;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        UserEmail: userEmail,
        password,
      }),
    });
  },

  async register(data: {
    UserName: string;
    UserEmail: string;
    password: string;
    UserPhoneNumber: string;
    UserAvatar?: string;
    UserDisplayName?: string;
    FriendList?: any[];
    LinkedAccounts?: any[];
  }) {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        ...data,
        UserAvatar: data.UserAvatar || '',
        UserDisplayName: data.UserDisplayName || '',
        FriendList: data.FriendList || [],
        LinkedAccounts: data.LinkedAccounts || [],
      }),
    });
  },

  async forgotPassword(email: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new ApiRequestError(
          data.message || "Failed to send OTP",
          response.status
        );
      }

      return data;
    } catch (error) {
      if (error instanceof ApiRequestError) {
        throw error;
      }
      throw new ApiRequestError("Network error. Please check your connection.");
    }
  },

  async verifyOtp(email: string, otp: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new ApiRequestError(
          data.message || "Invalid or expired OTP",
          response.status
        );
      }

      return data;
    } catch (error) {
      if (error instanceof ApiRequestError) {
        throw error;
      }
      throw new ApiRequestError("Network error. Please check your connection.");
    }
  },

  async resetPassword(email: string, otp: string, newPassword: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, otp, newPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new ApiRequestError(
          data.message || "Failed to reset password",
          response.status
        );
      }

      return data;
    } catch (error) {
      if (error instanceof ApiRequestError) {
        throw error;
      }
      throw new ApiRequestError("Network error. Please check your connection.");
    }
  },
};