import { isBackendConnected } from '@/config/env';
import type { AuthSession, Customer, Locale } from '@/types';
import { apiFetch, mockDelay, ServiceRequestError } from './apiClient';

export const customerService = {
  async requestOtp(phone: string): Promise<{ sent: boolean; expiresInSec: number }> {
    if (isBackendConnected()) {
      return apiFetch('/auth/otp/request', {
        method: 'POST',
        body: JSON.stringify({ phone }),
      });
    }
    await mockDelay(280);
    return { sent: true, expiresInSec: 120 };
  },

  async verifyOtp(params: {
    phone: string;
    otp: string;
    fullName?: string;
    email?: string;
    preferredLanguage?: Locale;
  }): Promise<AuthSession> {
    if (isBackendConnected()) {
      return apiFetch<AuthSession>('/auth/otp/verify', {
        method: 'POST',
        body: JSON.stringify(params),
      });
    }

    await mockDelay(320);

    if (params.otp.trim() !== '1234') {
      throw new ServiceRequestError(
        'Invalid OTP verification code',
        'INVALID_OTP',
        400
      );
    }

    const customer: Customer = {
      id: `cust-${params.phone.replace(/\D/g, '').slice(-6) || 'demo'}`,
      fullName: params.fullName?.trim() || 'كريم منصور',
      phone: params.phone.trim(),
      email: params.email?.trim() || undefined,
      preferredLanguage: params.preferredLanguage || 'ar',
      createdAt: new Date().toISOString(),
    };

    return {
      customer,
      isAuthenticated: true,
      authenticatedAt: new Date().toISOString(),
    };
  },

  async updateProfile(
    customer: Customer,
    updates: Partial<Pick<Customer, 'fullName' | 'email' | 'preferredLanguage'>>
  ): Promise<Customer> {
    if (isBackendConnected()) {
      return apiFetch<Customer>('/customers/me', {
        method: 'PATCH',
        body: JSON.stringify(updates),
      });
    }
    await mockDelay(220);
    return {
      ...customer,
      ...updates,
    };
  },
};
