// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import type { HTMLAttributes } from 'react';
import { IconCheck, IconX } from './icons';
import { Loader } from './Loader';
import './Trace.css';

/** Status of an execution-trace step. */
export type TraceStatus = 'pending' | 'running' | 'ok' | 'error';

export interface TraceStep {
  /** Unique step id. */
  id: string;
  /** Step name. */
  label: string;
  /** Detail below the name, e.g. a query or a result. */
  detail?: string;
  /** Step status. Defaults to "ok". */
  status?: TraceStatus;
  /** Duration, e.g. "1.2 s". */
  duration?: string;
}

export interface TraceProps extends HTMLAttributes<HTMLOListElement> {
  /** Execution-trace steps, first to last. */
  steps: TraceStep[];
  /** Accessible name for screen readers. Defaults to "Execution trace". */
  'aria-label'?: string;
}

/** Marker content, depending on the step status. */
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

/** Trace — an AI-agent-style execution trace: steps, statuses, timings. */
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
