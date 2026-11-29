import { useState } from 'react';
import { Stepper } from '../creu';
import type { StepItem } from '../creu';
import DocsCodeBlock from '../components/DocsCodeBlock';

const orderSteps: StepItem[] = [
  { label: 'Cart' },
  { label: 'Shipping' },
  { label: 'Payment' },
  { label: 'Review' },
];

const describedSteps: StepItem[] = [
  { label: 'Account', description: 'Create your account' },
  { label: 'Profile', description: 'Tell us about yourself' },
  { label: 'Done', description: 'Start using CreuDocs' },
];

const stepperCode = `import { Stepper } from '@crystalplatforms/creu';

<Stepper
  current={1}
  onStepChange={(index) => console.log(index)}
  aria-label="Checkout progress"
  steps={[
    { label: 'Cart' },
    { label: 'Shipping' },
    { label: 'Payment' },
    { label: 'Review' },
  ]}
/>`;

export default function StepperPage() {
  const [step, setStep] = useState(1);
  const [descStep, setDescStep] = useState(1);
  const [verticalSmStep, setVerticalSmStep] = useState(2);

  return (
    <article className="docs-page">
      <header className="docs-header">
        <h1>Stepper</h1>
      </header>

      <section className="docs-section">
        <h2>Horizontal</h2>
        <div className="docs-canvas">
          <Stepper steps={orderSteps} current={step} onStepChange={setStep} aria-label="Checkout progress" />
        </div>
      </section>

      <section className="docs-section">
        <h2>Vertical</h2>
        <div className="docs-canvas">
          <Stepper
            orientation="vertical"
            steps={describedSteps}
            current={descStep}
            onStepChange={setDescStep}
            aria-label="Onboarding vertical"
          />
          <Stepper
            orientation="vertical"
            size="sm"
            steps={orderSteps}
            current={verticalSmStep}
            onStepChange={setVerticalSmStep}
            aria-label="Checkout vertical"
          />
        </div>
      </section>
      <DocsCodeBlock code={stepperCode} />
    </article>
  );
}
