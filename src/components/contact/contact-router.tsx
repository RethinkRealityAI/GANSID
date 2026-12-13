'use client';

import { useId, useState } from 'react';
import { HubIconGlyph } from '@/components/page/blocks';

type Topic = {
  id: string;
  label: string;
  icon: string;
  to: string;
  note: string;
  alt?: { label: string; href: string };
};

/**
 * Contact, routed: the visitor picks what it's about, sees who will answer,
 * and writes their message. Sending opens their own email app with the
 * message filled in, so nothing is lost while the new site has no form backend.
 */
export function ContactRouter({ topics }: { topics: Topic[] }) {
  const [topicId, setTopicId] = useState(topics[0].id);
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [msg, setMsg] = useState('');
  const id = useId();
  const topic = topics.find((t) => t.id === topicId)!;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `${topic.label}${org ? ` · ${org}` : ''}`;
    const body = `${msg}\n\n${name}${org ? `\n${org}` : ''}`;
    location.href = `mailto:${topic.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <fieldset>
        <legend className="text-lg font-bold">What is it about?</legend>
        <div className="mt-4 grid gap-2.5">
          {topics.map((t) => {
            const on = t.id === topicId;
            return (
              <label
                key={t.id}
                className={`flex cursor-pointer items-center gap-4 rounded-2xl p-3.5 ring-1 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-teal ${
                  on ? 'bg-ink text-white ring-ink' : 'bg-white ring-ink/8 hover:ring-ink/25'
                }`}
              >
                <input type="radio" name={`${id}-topic`} className="sr-only" checked={on} onChange={() => setTopicId(t.id)} />
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${on ? 'bg-white/15' : 'bg-mist text-red'}`}>
                  <HubIconGlyph name={t.icon} className="size-5" />
                </span>
                <span className="font-semibold">{t.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="relative isolate">
        <span aria-hidden="true" className="absolute -top-8 right-10 -z-10 size-64 rounded-full bg-red/25 blur-3xl" />
        <span aria-hidden="true" className="absolute -bottom-8 left-0 -z-10 size-56 rounded-full bg-teal/20 blur-3xl" />
        <form onSubmit={send} className="glass rounded-[2rem] p-6 md:p-8">
          <div key={topic.id} className="pick-in rounded-2xl bg-white/70 p-4 ring-1 ring-ink/5">
            <p className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">Goes to</p>
            <p className="mt-1 font-bold break-all text-red">{topic.to}</p>
            <p className="mt-1 text-sm text-ink-soft">{topic.note}</p>
            {topic.alt && (
              <a href={topic.alt.href} className="mt-2 inline-flex text-sm font-bold text-teal">
                {topic.alt.label} <span aria-hidden="true">&nbsp;→</span>
              </a>
            )}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`} className="text-sm font-semibold">
                Your name
              </label>
              <input
                id={`${id}-name`}
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 h-12 w-full rounded-xl bg-white px-4 ring-1 ring-ink/10 focus:ring-2 focus:ring-teal focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor={`${id}-org`} className="text-sm font-semibold">
                Organization <span className="font-normal text-ink-soft">(optional)</span>
              </label>
              <input
                id={`${id}-org`}
                autoComplete="organization"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="mt-1.5 h-12 w-full rounded-xl bg-white px-4 ring-1 ring-ink/10 focus:ring-2 focus:ring-teal focus:outline-none"
              />
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor={`${id}-msg`} className="text-sm font-semibold">
              Message
            </label>
            <textarea
              id={`${id}-msg`}
              required
              rows={5}
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              className="mt-1.5 w-full rounded-xl bg-white px-4 py-3 ring-1 ring-ink/10 focus:ring-2 focus:ring-teal focus:outline-none"
            />
          </div>
          <button type="submit" className="mt-6 flex h-13 w-full items-center justify-center gap-2 rounded-full bg-red py-3.5 font-bold text-white hover:bg-crimson">
            Write the email <span aria-hidden="true">→</span>
          </button>
          <p className="mt-3 text-center text-xs text-ink-soft">Opens your email app with your message ready to send.</p>
        </form>
      </div>
    </div>
  );
}
