'use client';

import * as React from 'react';
import { BellRing, HandHelping, MapPin, Receipt, UtensilsCrossed } from 'lucide-react';
import { tableService } from '@/services';
import type { Branch, Restaurant, ServiceRequestType, Table } from '@/types';
import { useLanguageStore } from '@/store/useLanguageStore';
import { useSessionStore } from '@/store/useSessionStore';
import { useToastStore } from '@/store/useToastStore';
import { getDictionary, tText } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface TableActionsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  restaurant: Restaurant;
  branch: Branch;
  table: Table | null;
}

export function TableActionsSheet({
  isOpen,
  onClose,
  restaurant,
  branch,
  table,
}: TableActionsSheetProps) {
  const locale = useLanguageStore((s) => s.locale);
  const dict = getDictionary(locale);
  const pushToast = useToastStore((s) => s.pushToast);

  const recordServiceRequest = useSessionStore((s) => s.recordServiceRequest);
  const getRemainingCooldownSeconds = useSessionStore(
    (s) => s.getRemainingCooldownSeconds
  );

  const [selectedType, setSelectedType] =
    React.useState<ServiceRequestType>('call_waiter');
  const [note, setNote] = React.useState('');
  const [isSending, setIsSending] = React.useState(false);
  const [, setTick] = React.useState(0);

  React.useEffect(() => {
    if (!isOpen) return;
    const t = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, [isOpen]);

  const cooldown = getRemainingCooldownSeconds(selectedType);

  const actions: Array<{
    type: ServiceRequestType;
    title: string;
    desc: string;
    icon: React.ReactNode;
  }> = [
    {
      type: 'call_waiter',
      title: dict.services.callWaiter,
      desc: dict.services.callWaiterDesc,
      icon: <BellRing className="h-5 w-5" />,
    },
    {
      type: 'request_bill',
      title: dict.services.requestBill,
      desc: dict.services.requestBillDesc,
      icon: <Receipt className="h-5 w-5" />,
    },
    {
      type: 'request_assistance',
      title: dict.services.requestAssistance,
      desc: dict.services.requestAssistanceDesc,
      icon: <HandHelping className="h-5 w-5" />,
    },
  ];

  const handleSend = async () => {
    if (cooldown > 0) return;
    setIsSending(true);
    try {
      const req = await tableService.sendServiceRequest({
        restaurantId: restaurant.id,
        branchId: branch.id,
        tableId: table?.id,
        tableNumber: table?.number,
        type: selectedType,
        note,
      });
      recordServiceRequest(req);
      setNote('');
      pushToast({
        type: 'success',
        title: dict.services.requestSent,
      });
      onClose();
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={dict.services.title}
      subtitle={dict.services.subtitle}
      closeAriaLabel={dict.common.close}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-2xl bg-[var(--brand-surface-soft)] p-3.5 border border-[var(--brand-border)] text-xs">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[var(--brand-primary)] shrink-0" />
            <span className="font-semibold">{tText(branch.name, locale)}</span>
          </div>
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="h-4 w-4 text-[var(--brand-primary)] shrink-0" />
            <span className="font-semibold font-mono-num">
              {table
                ? `${dict.header.tableLabel} #${table.number} (${tText(
                    table.zone,
                    locale
                  )})`
                : dict.header.takeawayMode}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          {actions.map((act) => {
            const active = selectedType === act.type;
            const rem = getRemainingCooldownSeconds(act.type);
            return (
              <button
                key={act.type}
                type="button"
                onClick={() => setSelectedType(act.type)}
                className={cn(
                  'flex w-full items-start gap-3 rounded-2xl border p-3.5 text-start transition-all cursor-pointer',
                  active
                    ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)]'
                    : 'border-[var(--brand-border)] hover:bg-[var(--brand-surface-soft)]'
                )}
              >
                <div
                  className={cn(
                    'rounded-xl p-2',
                    active
                      ? 'bg-[var(--brand-primary)] text-white'
                      : 'bg-[var(--brand-surface-soft)] text-[var(--brand-text-muted)]'
                  )}
                >
                  {act.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold">{act.title}</p>
                    {rem > 0 && (
                      <span className="text-[11px] font-mono-num text-[var(--brand-warning)]">
                        {rem}s
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--brand-text-muted)]">
                    {act.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="service-note" className="block text-xs font-bold">
            {dict.services.optionalNote}
          </label>
          <input
            id="service-note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={dict.services.notePlaceholder}
            className="w-full min-h-11 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] px-3.5 text-sm focus:border-[var(--brand-primary)] focus:outline-none"
          />
        </div>

        {cooldown > 0 && (
          <p className="text-xs font-medium text-[var(--brand-warning)] text-center">
            {dict.services.cooldownActive} <span className="font-mono-num">{cooldown}s</span>
          </p>
        )}

        <Button
          fullWidth
          size="lg"
          isLoading={isSending}
          disabled={cooldown > 0}
          onClick={handleSend}
        >
          {dict.services.sendRequest}
        </Button>
      </div>
    </Modal>
  );
}
