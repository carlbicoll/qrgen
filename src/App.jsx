import { useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, ShieldCheck } from 'lucide-react';
import Swap from './components/Swap.jsx';
import LinkForm from './components/LinkForm.jsx';
import QrResult from './components/QrResult.jsx';

// Must match the exit animation length in styles.css (--motion-exit).
const SWAP_MS = 170;

export default function App() {
  const [text, setText] = useState('');
  const [panel, setPanel] = useState('form');
  const [error, setError] = useState(null);
  const [qr, setQr] = useState(null);

  const handleChange = (next) => {
    setText(next);
    if (error) setError(null);
  };

  const handleSubmit = async (event) => {
    event?.preventDefault?.();
    const value = text.trim();
    if (!value) {
      setError('Enter a link or some text first.');
      return;
    }

    setError(null);
    try {
      const dataUrl = await QRCode.toDataURL(value, {
        width: 1024,
        margin: 3,
        errorCorrectionLevel: 'M',
      });
      setQr({ text: value, dataUrl });
      setPanel('result');
    } catch (qrError) {
      const message = String(qrError?.message || '').toLowerCase();
      if (message.includes('too big') || message.includes('too long')) {
        setError('That text is too long for a QR code. Shorten it and try again.');
      } else {
        setError('Could not make a QR code. Try again.');
      }
      setPanel('form');
    }
  };

  const handleAnother = () => {
    setText('');
    setQr(null);
    setError(null);
    setPanel('form');
  };

  const panelContent =
    panel === 'result' && qr ? (
      <QrResult data={qr} onAnother={handleAnother} />
    ) : (
      <LinkForm value={text} onChange={handleChange} onSubmit={handleSubmit} error={error} />
    );

  return (
    <div className="page">
      <a className="skip-link" href="#generator">
        Skip to generator
      </a>

      <header className="site-header enter" style={{ '--enter-index': 0 }}>
        <a className="brand" href="/" aria-label="QR Code Generator home">
          <span className="brand-mark" aria-hidden="true">
            <QrCode size={18} />
          </span>
          <span className="brand-text">qr generator</span>
        </a>
        <span className="header-note">
          <ShieldCheck size={16} aria-hidden="true" />
          <span>Runs in your browser</span>
        </span>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow enter" style={{ '--enter-index': 1 }}>
            <QrCode size={14} aria-hidden="true" />
            <span>QR Code Generator</span>
          </p>
          <h1 className="enter" style={{ '--enter-index': 2 }}>
            Paste a link.
            <br />
            Get a <span className="accent-word">QR code</span>.
          </h1>
          <p className="lede enter" style={{ '--enter-index': 3 }}>
            Paste a link or any text. The QR code is drawn in your browser, and you can download it
            as a PNG image.
          </p>
        </section>

        <section
          className="converter-card enter"
          id="generator"
          aria-labelledby="generator-heading"
          style={{ '--enter-index': 4 }}
        >
          <div className="card-top">
            <h2 id="generator-heading">Create a QR code</h2>
            <span className="card-chip">
              <QrCode size={14} aria-hidden="true" />
              <span>PNG · 1024 px</span>
            </span>
          </div>
          <Swap stateKey={panel} duration={SWAP_MS}>
            {panelContent}
          </Swap>
        </section>

        <section className="how enter" aria-labelledby="how-heading" style={{ '--enter-index': 5 }}>
          <h2 id="how-heading">How it works</h2>
          <ol className="how-list">
            <li>
              <span className="how-num" aria-hidden="true">
                1
              </span>
              <div>
                <h3>Paste a link or text</h3>
                <p>A website address, a short message, or anything else you want to scan.</p>
              </div>
            </li>
            <li>
              <span className="how-num" aria-hidden="true">
                2
              </span>
              <div>
                <h3>Generate the code</h3>
                <p>The QR code appears right away. Nothing leaves your browser.</p>
              </div>
            </li>
            <li>
              <span className="how-num" aria-hidden="true">
                3
              </span>
              <div>
                <h3>Download and scan</h3>
                <p>Download the PNG and point a phone camera at it to open the link.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="notes enter" aria-labelledby="notes-heading" style={{ '--enter-index': 6 }}>
          <h2 id="notes-heading">Good to know</h2>
          <ul>
            <li>The downloaded file is a 1024 × 1024 px PNG with a white border.</li>
            <li>Keep the text short so the code stays easy to scan.</li>
            <li>Nothing is uploaded. The QR code is made on your device.</li>
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <span>qr generator</span>
        <span>Runs entirely in your browser. Nothing is uploaded.</span>
      </footer>
    </div>
  );
}
