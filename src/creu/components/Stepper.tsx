// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { IconCheck } from './icons';
import './Stepper.css';

/** One step of a process. */
export interface StepItem {
  /** Step name. */
  label: string;
  /** Extra description below the name (shown in both vertical and horizontal orientations). */
  description?: string;
}

export interface StepperProps {
  /** Steps in execution order. */
  steps: StepItem[];
  /** Zero-based index of the current step; steps before it count as done. */
  current: number;
  /** Layout. Defaults to "horizontal". */
  orientation?: 'horizontal' | 'vertical';
  /** Size. Defaults to "md". */
  size?: 'sm' | 'md';
  /** When provided, steps become clickable and call it with the step index. */
  onStepChange?: (index: number) => void;
  'aria-label'?: string;
  className?: string;
}

export const Stepper = function Stepper({
  steps,
  current,
  orientation = 'horizontal',
  size = 'md',
  onStepChange,
  'aria-label': ariaLabel,
  className,
}: StepperProps) {
  const clickable = onStepChange != null;

  return (
    <ol
      aria-label={ariaLabel}
      className={[
        'creu-stepper',
        `creu-stepper--${orientation}`,
        `creu-stepper--${size}`,
        clickable ? 'creu-stepper--clickable' : '',
        className,
      ].filter(Boolean).join(' ')}
    >
      {steps.map((step, index) => {
        const status = index < current ? 'done' : index === current ? 'current' : 'upcoming';
        return (
          <li
            key={`${step.label}-${index}`}
            aria-current={status === 'current' ? 'step' : undefined}
            className={`creu-stepper__step creu-stepper__step--${status}`}
          >
            <div className="creu-stepper__marker">
              <button
                type="button"
                className="creu-stepper__circle"
                aria-label={`${step.label}${status === 'done' ? ' (completed)' : ''}`}
                disabled={!clickable}
                tabIndex={clickable ? 0 : -1}
                onClick={() => onStepChange?.(index)}
              >
                {status === 'done' ? <IconCheck size={14} /> : index + 1}
              </button>
              <span aria-hidden className="creu-stepper__line" />
            </div>
            <div className="creu-stepper__body">
              <span className="creu-stepper__label">{step.label}</span>
              {step.description ? <span className="creu-stepper__description">{step.description}</span> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
};
