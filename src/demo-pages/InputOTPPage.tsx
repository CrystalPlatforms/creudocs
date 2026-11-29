import { useState } from 'react';
import { IconCheck, IconX } from '@tabler/icons-react';
import { InputOTP, Button } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

interface AutoCheckOtpProps {
  success?: boolean;
  label: string;
}

function AutoCheckOtp({ success = false, label }: AutoCheckOtpProps) {
  const [code, setCode] = useState('');
  const complete = code.length === 6;

  if (!complete) {
    return (
      <InputOTP length={6} value={code} onValueChange={setCode} aria-label={label} />
    );
  }

  return (
    <div className={success ? 'docs-otp-result docs-otp-result--success' : 'docs-otp-result docs-otp-result--error'}>
      {success ? <IconCheck size={52} stroke={2} aria-hidden="true" /> : <IconX size={52} stroke={2} aria-hidden="true" />}
      <Button size="sm" onClick={() => setCode('')}>{success ? 'Continue' : 'Try again'}</Button>
    </div>
  );
}

const inputOtpCode = `import { InputOTP } from '@crystalplatforms/creu';

<InputOTP
  length={6}
  masked
  onValueChange={(value) => console.log(value)}
  aria-label="Verification code"
/>`;

export default function InputOTPPage() {
  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Input OTP</h1>
      </header>

      <section className="docs-section">
        <h2>States</h2>
        <div className="docs-canvas">
          <InputOTP length={6} aria-label="Verification code" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Sizes</h2>
        <div className="docs-canvas">
          <InputOTP length={5} size="sm" aria-label="Small code" />
          <InputOTP length={5} size="md" aria-label="Medium code" />
          <InputOTP length={5} size="lg" aria-label="Large code" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Masked</h2>
        <div className="docs-canvas">
          <InputOTP length={6} masked defaultValue="987654" aria-label="Masked code" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Auto-check</h2>
        <div className="docs-canvas docs-otp-autocheck">
          <div className="docs-otp-column">
            <h3>Valid</h3>
            <div className="docs-field">
              <AutoCheckOtp success label="Auto-check valid code" />
            </div>
          </div>
          <div className="docs-otp-divider" aria-hidden="true" />
          <div className="docs-otp-column">
            <h3>Invalid</h3>
            <div className="docs-field">
              <AutoCheckOtp label="Auto-check invalid code" />
            </div>
          </div>
        </div>
      </section>

      <section className="docs-section">
        <h2>Disabled</h2>
        <div className="docs-canvas">
          <InputOTP length={6} disabled defaultValue="777" aria-label="Disabled code" />
        </div>
      </section>
      <DocsCodeBlock code={inputOtpCode} />
    </article>
  );
}
