import type { HTMLAttributes } from 'react';
import { IconCheck, IconX } from './icons';
import { Loader } from './Loader';
import './Trace.css';

/** Status kroku śladu wykonania. */
export type TraceStatus = 'pending' | 'running' | 'ok' | 'error';

export interface TraceStep {
  /** Unikalny identyfikator kroku. */
  id: string;
  /** Nazwa kroku. */
  label: string;
  /** Dopisek pod nazwą, np. zapytanie czy wynik. */
  detail?: string;
  /** Status kroku. Domyślnie "ok". */
  status?: TraceStatus;
  /** Czas trwania, np. "1.2 s". */
  duration?: string;
}

export interface TraceProps extends HTMLAttributes<HTMLOListElement> {
  /** Kroki śladu wykonania, od pierwszego do ostatniego. */
  steps: TraceStep[];
  /** Dostępna nazwa dla czytników ekranu. Domyślnie "Execution trace". */
  'aria-label'?: string;
}

/** Zawartość markera zależna od statusu kroku. */
function StepMarker({ status }: { status: TraceStatus }) {
  if (status === 'ok') {
    return <IconCheck size={13} className="creu-trace__icon creu-trace__icon--ok" />;
  }
  if (status === 'error') {
    return <IconX size={13} className="creu-trace__icon creu-trace__icon--error" />;
  }
  if (status === 'running') {
    return <Loader size="sm" aria-hidden className="creu-trace__running" />;
  }
  return <span className="creu-trace__pending-dot" aria-hidden />;
}

/** Trace — ślad wykonania w stylu agentów AI: kroki, statusy, czasy. */
export const Trace = function Trace({
  steps,
  'aria-label': ariaLabel = 'Execution trace',
  className,
  ...rest
}: TraceProps) {
  const classes = ['creu-trace'];
  if (className) classes.push(className);

  return (
    <ol aria-label={ariaLabel} className={classes.join(' ')} {...rest}>
      {steps.map((step) => {
        const status: TraceStatus = step.status ?? 'ok';
        return (
          <li key={step.id} className={`creu-trace__step creu-trace__step--${status}`}>
            <span className="creu-trace__marker">
              <StepMarker status={status} />
            </span>
            <div className="creu-trace__body">
              <div className="creu-trace__row">
                <span className="creu-trace__label">{step.label}</span>
                {step.duration != null ? (
                  <span className="creu-trace__duration">{step.duration}</span>
                ) : null}
              </div>
              {step.detail != null ? (
                <span className="creu-trace__detail">{step.detail}</span>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
};
