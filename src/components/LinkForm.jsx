import { AlertCircle, ArrowRight, Link2, X } from 'lucide-react';

export default function LinkForm({ value, onChange, onSubmit, error }) {
  return (
    <form className="link-form" onSubmit={onSubmit} noValidate>
      <label className="field-label" htmlFor="qr-text">
        Link or text
      </label>
      <div className={`url-field${error ? ' is-invalid' : ''}`}>
        <Link2 className="url-icon" size={18} aria-hidden="true" />
        <input
          id="qr-text"
          name="text"
          type="text"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck="false"
          placeholder="https://example.com or any text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'qr-error' : 'qr-hint'}
        />
        {value ? (
          <button type="button" className="icon-btn" aria-label="Clear text" onClick={() => onChange('')}>
            <X size={16} aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {error ? (
        <p id="qr-error" className="form-error" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}

      <button type="submit" className="primary-btn">
        <span>Generate QR code</span>
        <ArrowRight className="btn-icon" size={18} aria-hidden="true" />
      </button>

      <p id="qr-hint" className="fine-print">
        The QR code is made on this device. Nothing is sent to a server.
      </p>
    </form>
  );
}
