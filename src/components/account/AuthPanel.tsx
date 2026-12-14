'use client';

import * as React from 'react';
import Link from 'next/link';
import { ShieldCheck, Smartphone, UserCheck } from 'lucide-react';
import { customerService } from '@/services';
import type { Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary } from '@/lib/i18n';
import { buildRestaurantUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface AuthPanelProps {
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function AuthPanel({ restaurant, sessionQuery }: AuthPanelProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);
  const setAuthSession = useAuthStore((s) => s.setAuthSession);

  const [mode, setMode] = React.useState<'login' | 'signup'>('login');
  const [step, setStep] = React.useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = React.useState('01012345678');
  const [fullName, setFullName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [otp, setOtp] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[0-9+\s-]{8,16}$/.test(phone.trim())) {
      setError(dict.checkout.validationPhoneInvalid);
      return;
    }
    if (mode === 'signup' && fullName.trim().length < 2) {
      setError(dict.checkout.validationNameRequired);
      return;
    }

    setIsLoading(true);
    try {
      await customerService.requestOtp(phone.trim());
      setStep('otp');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      const auth = await customerService.verifyOtp({
        phone: phone.trim(),
        otp,
        fullName: fullName.trim() || undefined,
        email: email.trim() || undefined,
        preferredLanguage: locale,
      });
      setAuthSession(auth);
      pushToast({
        type: 'success',
        title: dict.common.verified,
        description: auth.customer.fullName,
      });
    } catch {
      setError(
        locale === 'ar'
          ? 'رمز التحقق غير صحيح (استخدم 1234 للمعاينة).'
          : 'Invalid verification code (use 1234 for demo).'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-[var(--brand-border)] bg-[var(--brand-surface)] p-6 sm:p-8 shadow-sm space-y-6">
      <div className="text-center space-y-2">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
          {step === 'phone' ? (
            <Smartphone className="h-6 w-6" />
          ) : (
            <ShieldCheck className="h-6 w-6" />
          )}
        </div>
        <h1 className="text-xl font-extrabold">
          {step === 'otp'
            ? dict.account.otpTitle
            : mode === 'login'
              ? dict.account.loginTitle
              : dict.account.signUpTitle}
        </h1>
        <p className="text-xs sm:text-sm text-[var(--brand-text-muted)]">
          {step === 'otp'
            ? `${dict.account.otpSubtitle} (${phone})`
            : dict.account.loginSubtitle}
        </p>
      </div>

      {step === 'phone' ? (
        <form onSubmit={handleRequestOtp} className="space-y-4">
          {mode === 'signup' && (
            <>
              <Input
                label={dict.account.nameLabel}
                placeholder={dict.checkout.fullNamePlaceholder}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <Input
                label={dict.account.emailLabel}
                placeholder={dict.checkout.emailPlaceholder}
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </>
          )}

          <Input
            label={dict.account.phoneLabel}
            placeholder={dict.checkout.phonePlaceholder}
            dir="ltr"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={error || undefined}
          />

          <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
            {dict.account.sendOtp}
          </Button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <div className="rounded-xl bg-[var(--brand-surface-soft)] px-3.5 py-2.5 text-xs text-[var(--brand-text-muted)] text-center">
            {dict.account.demoOtpHint}
          </div>
          <Input
            label={dict.account.otpTitle}
            placeholder="1234"
            dir="ltr"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            error={error || undefined}
            className="text-center text-lg tracking-[0.4em] font-mono-num"
          />

          <Button type="submit" fullWidth size="lg" isLoading={isLoading}>
            <UserCheck className="h-4 w-4" />
            {dict.account.verifyOtp}
          </Button>

          <button
            type="button"
            onClick={() => {
              setStep('phone');
              setError(null);
            }}
            className="w-full text-center text-xs font-semibold text-[var(--brand-text-muted)] hover:underline cursor-pointer"
          >
            {dict.common.back}
          </button>
        </form>
      )}

      <div className="space-y-2.5 pt-2 border-t border-[var(--brand-border)] text-center">
        <button
          type="button"
          onClick={() => {
            setMode((m) => (m === 'login' ? 'signup' : 'login'));
            setStep('phone');
            setError(null);
          }}
          className="text-xs font-bold text-[var(--brand-primary)] hover:underline cursor-pointer"
        >
          {mode === 'login'
            ? dict.account.switchToSignUp
            : dict.account.switchToLogin}
        </button>

        {restaurant.allowGuestCheckout && (
          <Link
            href={buildRestaurantUrl(restaurant.slug, 'menu', sessionQuery)}
            className="block"
          >
            <Button variant="ghost" fullWidth size="sm">
              {dict.account.continueAsGuest}
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
