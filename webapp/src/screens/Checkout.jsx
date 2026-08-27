import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import BackHeader from '../components/BackHeader.jsx';
import { dayList, eur, findTasting, TRANSFER_PRICE } from '../data/tastings.js';
import { useApp } from '../state/AppState.jsx';
import { useBookingDraft } from '../state/BookingDraft.jsx';

const PAY_METHODS = [
  { id: 'card', name: 'Visa · 4242', note: 'Saved' },
  { id: 'apple', name: 'Apple Pay', note: 'Face ID' },
  { id: 'cellar', name: 'Pay at the cellar', note: 'Card held' },
];

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const t = findTasting(id);
  const { draft, update } = useBookingDraft();
  const { bookings, addBooking } = useApp();
  const [note, setNote] = useState('');

  if (draft.tastingId !== id) return null;

  const days = dayList();
  const slot = t.slots[draft.slotIdx] || t.slots[0];
  const day = days[draft.dayIdx];
  const whenText = `${day.dow} ${day.num} Aug · ${slot.time}`;
  const guestLabel = `${draft.guests} guest${draft.guests > 1 ? 's' : ''}`;
  const transferSuffix = draft.transfer ? ' · transfer included' : '';

  const lines = [{ k: `${eur(t.price)} × ${draft.guests} guest${draft.guests > 1 ? 's' : ''}`, v: eur(t.price * draft.guests) }];
  if (draft.transfer) lines.push({ k: `Return transfer × ${draft.guests}`, v: eur(TRANSFER_PRICE * draft.guests) });
  const total = t.price * draft.guests + (draft.transfer ? TRANSFER_PRICE * draft.guests : 0);
  const payLabel = `Pay ${eur(total)}`;

  function confirm() {
    const ref = 'PDR-' + (4820 + bookings.length * 7);
    const booking = {
      ref, title: t.title, winery: t.winery, place: t.place, when: whenText,
      guestLabel, transferSuffix, total: eur(total),
      hostLine: `${t.host} at ${t.winery} has your booking. The ticket is in your inbox, and they will text if the gate is shut.`,
      rows: [
        { k: 'When', v: whenText },
        { k: 'Guests', v: draft.guests },
        { k: 'Pours', v: `${t.wines.length} wines · ${t.dur}` },
        { k: 'Transfer', v: draft.transfer ? `From ${t.pickup}` : 'Not booked' },
        { k: 'Paid', v: eur(total) },
      ],
    };
    addBooking(booking);
    navigate(`/ticket/${ref}`);
  }

  return (
    <div className="screen">
      <BackHeader title="Checkout" subtitle="Step 2 of 2 · confirmed instantly" onBack={() => navigate(`/tasting/${id}/book`)} />
      <div className="pd-scroll" style={{ flex: 1, padding: '16px 22px 128px' }}>
        <div className="card" style={{ gap: 5 }}>
          <div className="card-kicker">{whenText}</div>
          <div className="card-title" style={{ fontSize: 17 }}>{t.title}</div>
          <div style={{ fontSize: 12, color: 'color-mix(in srgb,var(--color-text) 55%,transparent)' }}>{t.winery} · {guestLabel}{transferSuffix}</div>
        </div>

        <h6 style={{ margin: '22px 0 10px' }}>Who is coming</h6>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          <div className="field"><label>Name</label><input className="input" defaultValue="Elena Whitfield" readOnly /></div>
          <div className="field"><label>Email · your ticket goes here</label><input className="input" defaultValue="elena.w@gmail.com" readOnly /></div>
          <div className="field"><label>Mobile · the host may text about the gate</label><input className="input" defaultValue="+44 7700 900 812" readOnly /></div>
          <div className="field">
            <label>Anything we should know</label>
            <textarea className="input" style={{ minHeight: 64 }} placeholder="Allergies, a birthday, one guest not drinking…" value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
        </div>

        <h6 style={{ margin: '22px 0 10px' }}>Payment</h6>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {PAY_METHODS.map((p) => (
            <div
              key={p.id}
              onClick={() => update({ pay: p.id })}
              style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 12px', cursor: 'pointer', borderRadius: 'var(--radius-md)', border: `1px solid ${draft.pay === p.id ? 'var(--color-accent)' : 'var(--color-divider)'}` }}
            >
              <span className="radio" style={{ pointerEvents: 'none' }}><input type="radio" checked={draft.pay === p.id} readOnly /><span className="dot" /></span>
              <span style={{ fontSize: 13.5 }}>{p.name}</span>
              <span style={{ marginLeft: 'auto', fontSize: 11, color: 'color-mix(in srgb,var(--color-text) 45%,transparent)' }}>{p.note}</span>
            </div>
          ))}
        </div>

        <table className="table" style={{ fontSize: 13, marginTop: 20, fontVariantNumeric: 'tabular-nums' }}>
          <tbody>
            {lines.map((l) => (
              <tr key={l.k}><td style={{ paddingLeft: 0 }}>{l.k}</td><td style={{ paddingRight: 0, textAlign: 'right' }}>{l.v}</td></tr>
            ))}
            <tr>
              <td style={{ paddingLeft: 0, borderBottom: 0, fontFamily: 'var(--font-heading)', fontSize: 16 }}>Total</td>
              <td style={{ paddingRight: 0, borderBottom: 0, textAlign: 'right', fontFamily: 'var(--font-heading)', fontSize: 16 }}>{eur(total)}</td>
            </tr>
          </tbody>
        </table>
        <div style={{ fontSize: 11.5, marginTop: 9, lineHeight: 1.55, color: 'color-mix(in srgb,var(--color-text) 50%,transparent)' }}>{t.cancel} No booking fee — the cellar keeps the rest.</div>
      </div>
      <div className="sticky-bottom">
        <button className="btn btn-primary btn-block" style={{ minHeight: 46, fontSize: 15, marginTop: 0 }} onClick={confirm}>{payLabel}</button>
      </div>
    </div>
  );
}
