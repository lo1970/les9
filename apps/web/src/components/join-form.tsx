'use client';

import type { Locale } from '@les9/domain';
import { translate, type MessageKey } from '@les9/i18n';
import Link from 'next/link';
import { useState } from 'react';
import type { FormEvent } from 'react';

/** Numéro international vers E.164, par exemple +32400000000. Vide ou invalide : null. */
export function toE164(raw: string): string | null {
  const compact = raw.trim().replace(/[\s().-]/g, '');
  const withPlus = compact.startsWith('00') ? `+${compact.slice(2)}` : compact;
  if (!/^\+[1-9]\d{7,14}$/.test(withPlus)) {
    return null;
  }
  return withPlus;
}

const ERROR_KEYS = {
  first_name: 'join.err.first_name',
  last_name: 'join.err.last_name',
  email: 'join.err.email',
  phone: 'join.err.phone',
  country: 'join.err.country',
  city: 'join.err.city',
  groups: 'join.err.groups',
  national: 'join.err.national',
  charter: 'join.err.charter',
  gdpr: 'join.err.gdpr',
  rate: 'join.err.rate',
} as const satisfies Record<string, MessageKey>;

type ErrorCode = keyof typeof ERROR_KEYS;

export function JoinForm({ locale, groups }: { locale: Locale; groups: string[] }) {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState<ErrorCode[]>([]);
  const [unavailable, setUnavailable] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setDone(false);
    setUnavailable(false);
    const phoneInput = form.elements.namedItem('phone');
    const rawPhone = phoneInput instanceof HTMLInputElement ? phoneInput.value : '';
    const e164 = toE164(rawPhone);
    if (!e164) {
      setErrors(['phone']);
      setPending(false);
      return;
    }
    if (phoneInput instanceof HTMLInputElement) {
      phoneInput.value = e164;
    }
    setPending(true);
    setErrors([]);
    try {
      const response = await fetch('/api/adherer.php', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      const payload = (await response.json()) as { ok?: boolean; errors?: string[] };
      if (payload.ok) {
        setDone(true);
        form.reset();
        return;
      }
      if (payload.errors?.includes('unavailable')) {
        setUnavailable(true);
        return;
      }
      const codes = (payload.errors ?? []).filter(
        (code): code is ErrorCode => code in ERROR_KEYS,
      );
      if (codes.length === 0) {
        setUnavailable(true);
        return;
      }
      setErrors(codes);
    } catch {
      setUnavailable(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      className="join"
      action="/api/adherer.php"
      method="post"
      onSubmit={onSubmit}
      noValidate={false}
    >
      <input type="hidden" name="locale" value={locale} />
      <div className="hp" aria-hidden="true">
        <label htmlFor="site_web">Site web</label>
        <input
          id="site_web"
          name="site_web"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <label>
        <span>{translate(locale, 'join.firstName')}</span>
        <input
          name="first_name"
          type="text"
          autoComplete="given-name"
          required
          maxLength={80}
        />
      </label>
      <label>
        <span>{translate(locale, 'join.lastName')}</span>
        <input
          name="last_name"
          type="text"
          autoComplete="family-name"
          required
          maxLength={80}
        />
      </label>
      <label>
        <span>{translate(locale, 'join.email')}</span>
        <input name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>
      <label>
        <span>{translate(locale, 'join.phone')}</span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          required
          maxLength={24}
          placeholder="+32 4xx xx xx xx"
          title="+32 4xx xx xx xx"
        />
        <span className="hint">{translate(locale, 'join.phoneHint')}</span>
      </label>
      <label>
        <span>{translate(locale, 'join.country')}</span>
        <input
          name="country"
          type="text"
          autoComplete="country-name"
          required
          maxLength={80}
        />
      </label>
      <label>
        <span>{translate(locale, 'join.city')}</span>
        <input name="city" type="text" autoComplete="address-level2" maxLength={80} />
      </label>
      <fieldset lang="fr">
        <legend>{translate(locale, 'join.groups')}</legend>
        <p className="hint">{translate(locale, 'join.groupsHint')}</p>
        {groups.map((group) => (
          <label key={group} className="check">
            <input type="checkbox" name="groups[]" value={group} />
            <span>{group}</span>
          </label>
        ))}
      </fieldset>
      <label>
        <span>{translate(locale, 'join.national')}</span>
        <input name="national" type="text" maxLength={120} />
        <span className="hint">{translate(locale, 'join.nationalHint')}</span>
      </label>
      <label className="check" lang="fr">
        <input type="checkbox" name="charter" value="1" required />
        <span>
          J&apos;ai lu et j&apos;adhère pleinement aux 10 principes non négociables de la{' '}
          <Link href={`/${locale}/charte`}>Charte</Link>
        </span>
      </label>
      <label className="check">
        <input type="checkbox" name="gdpr" value="1" required />
        <span>
          {translate(locale, 'join.gdpr')}{' '}
          <Link href={`/${locale}/confidentialite`}>
            {translate(locale, 'nav.privacy')}
          </Link>
        </span>
      </label>
      <button type="submit" disabled={pending}>
        {translate(locale, 'join.submit')}
      </button>
      {pending ? <p role="status">{translate(locale, 'join.sending')}</p> : null}
      {done ? <p role="status">{translate(locale, 'join.success')}</p> : null}
      {unavailable ? (
        <p role="alert">{translate(locale, 'join.err.unavailable')}</p>
      ) : null}
      {errors.length > 0 ? (
        <div role="alert">
          <p>{translate(locale, 'join.fail')}</p>
          <ul>
            {errors.map((code) => (
              <li key={code}>{translate(locale, ERROR_KEYS[code])}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </form>
  );
}
