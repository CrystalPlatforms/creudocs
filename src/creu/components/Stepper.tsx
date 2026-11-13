import { IconCheck } from './icons';
import './Stepper.css';

/** Jeden krok procesu. */
export interface StepItem {
  /** Nazwa kroku. */
  label: string;
  /** Dodatkowy opis pod nazwą (widoczny w orientacji pionowej i poziomej). */
  description?: string;
}

export interface StepperProps {
  /** Kroki w kolejności wykonywania. */
  steps: StepItem[];
  /** Indeks (od 0) bieżącego kroku; kroki przed nim są ukończone. */
  current: number;
  /** Układ. Domyślnie "horizontal". */
  orientation?: 'horizontal' | 'vertical';
  /** Rozmiar. Domyślnie "md". */
  size?: 'sm' | 'md';
  /** Podany — kroki stają się klikalne i wywołują tę funkcję z indeksem kroku. */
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
