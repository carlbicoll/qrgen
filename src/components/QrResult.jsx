import { Download, RotateCcw } from 'lucide-react';

export default function QrResult({ data, onAnother }) {
  const shortText = data.text.length > 80 ? `${data.text.slice(0, 80)}…` : data.text;

  return (
    <div className="result" role="status">
      <div className="qr-frame">
        <img
          className="qr-image"
          src={data.dataUrl}
          alt={`QR code for ${shortText}`}
          width="1024"
          height="1024"
        />
      </div>

      <p className="qr-text" title={data.text}>
        {data.text}
      </p>

      <dl className="result-stats" aria-label="File details">
        <div>
          <dt>File</dt>
          <dd>qrcode.png</dd>
        </div>
        <div>
          <dt>Image size</dt>
          <dd>1024 × 1024 px</dd>
        </div>
      </dl>

      <div className="panel-actions">
        <a className="primary-btn" href={data.dataUrl} download="qrcode.png">
          <Download size={18} aria-hidden="true" />
          <span>Download PNG</span>
        </a>
        <button type="button" className="secondary-btn" onClick={onAnother}>
          <RotateCcw size={16} aria-hidden="true" />
          <span>New QR code</span>
        </button>
      </div>

      <p className="fine-print">
        Scan it with a phone camera to test it. Longer text makes a denser code.
      </p>
    </div>
  );
}
