'use client';

import * as React from 'react';
import Link from 'next/link';
import { Bell, CheckCheck } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { notificationService } from '@/services';
import type { Restaurant } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useNotificationStore } from '@/store/useNotificationStore';
import { useNotificationsQuery } from '@/hooks/useLoyaltyQuery';
import { getDictionary, tText } from '@/lib/i18n';
import { buildRestaurantUrl, cn, formatDateTime } from '@/lib/utils';
import { Drawer } from '@/components/ui/Drawer';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';

interface NotificationsDrawerProps {
  restaurant: Restaurant;
  sessionQuery: { branchId?: string; tableId?: string; token?: string };
}

export function NotificationsDrawer({
  restaurant,
  sessionQuery,
}: NotificationsDrawerProps) {
  const queryClient = useQueryClient();
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);

  const isOpen = useNotificationStore((s) => s.isOpen);
  const closeDrawer = useNotificationStore((s) => s.closeDrawer);
  const setNotifications = useNotificationStore((s) => s.setNotifications);
  const markAllReadLocal = useNotificationStore((s) => s.markAllRead);
  const notifications = useNotificationStore((s) => s.notifications);

  const { data } = useNotificationsQuery(restaurant.id);

  React.useEffect(() => {
    if (data) setNotifications(data);
  }, [data, setNotifications]);

  const handleMarkAllRead = async () => {
    await notificationService.markAllAsRead(restaurant.id);
    markAllReadLocal();
    queryClient.invalidateQueries({
      queryKey: ['restaurant-notifications', restaurant.id],
    });
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={closeDrawer}
      title={dict.account.notificationsTitle}
      closeAriaLabel={dict.common.close}
      footer={
        notifications.some((n) => !n.isRead) ? (
          <Button variant="outline" fullWidth onClick={handleMarkAllRead}>
            <CheckCheck className="h-4 w-4" />
            {dict.account.markAllRead}
          </Button>
        ) : undefined
      }
    >
      {notifications.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-7 w-7" />}
          title={dict.account.noNotifications}
        />
      ) : (
        <div className="space-y-2.5">
          {notifications.map((item) => {
            const content = (
              <div
                className={cn(
                  'rounded-2xl border p-3.5 transition-colors',
                  item.isRead
                    ? 'border-[var(--brand-border)] bg-[var(--brand-surface)]'
                    : 'border-[var(--brand-primary)]/40 bg-[var(--brand-primary-soft)]/50'
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-[var(--brand-text)]">
                    {tText(item.title, locale)}
                  </p>
                  {!item.isRead && (
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--brand-primary)]" />
                  )}
                </div>
                <p className="mt-1 text-xs text-[var(--brand-text-muted)] leading-relaxed">
                  {tText(item.description, locale)}
                </p>
                <p className="mt-2 text-[11px] text-[var(--brand-text-subtle)]">
                  {formatDateTime(item.timestamp, locale)}
                </p>
              </div>
            );

            if (item.relatedOrderId) {
              return (
                <Link
                  key={item.id}
                  href={buildRestaurantUrl(
                    restaurant.slug,
                    `order/${item.relatedOrderId}`,
                    sessionQuery
                  )}
                  onClick={closeDrawer}
                  className="block"
                >
                  {content}
                </Link>
              );
            }
            return <div key={item.id}>{content}</div>;
          })}
        </div>
      )}
    </Drawer>
  );
}
