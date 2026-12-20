import { useEffect, useRef, useState } from 'react';

// The saved website does not include a working submission backend.
export default function DemoForm({ kind, className, children }) {
  const [status, setStatus] = useState('idle');
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  function submit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    if (kind === 'stay') {
      const form = e.currentTarget;
      const checkin = form.elements.namedItem('checkin');
      const checkout = form.elements.namedItem('checkout');
      if (checkout.value <= checkin.value) {
        checkout.setCustomValidity('Check-out must be after check-in.');
        checkout.reportValidity();
        return;
      }
    }
    setStatus('sending');
    timer.current = setTimeout(() => setStatus('done'), 1000);
  }
  if (status === 'done') return <div className="text-center py-8" role="status">
    <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4 text-green-600 text-3xl">✓</div>
    <h3 className="font-semibold text-xl mb-2">Thank You!</h3>
    <p className="text-muted-foreground mb-4">Demo submission completed. No {kind === 'stay' ? 'booking inquiry' : 'message'} was sent to a server.</p>
    <button className="border rounded-md px-4 py-2" type="button" onClick={() => setStatus('idle')}> {kind === 'stay' ? 'Submit Another Inquiry' : 'Send Another Message'} </button>
  </div>;
  return <form className={className} onSubmit={submit} onChange={e => { if (kind === 'stay') e.currentTarget.elements.namedItem('checkout')?.setCustomValidity(''); }}>
    <p className="text-xs text-muted-foreground">Demo form — details are not sent to a server.</p>
    <fieldset disabled={status === 'sending'} className="space-y-5 min-w-0" style={{ border: 0, padding: 0, margin: 0 }}>{children}</fieldset>
    {status === 'sending' && <p role="status" className="text-sm text-muted-foreground">Processing demo submission…</p>}
  </form>;
}
