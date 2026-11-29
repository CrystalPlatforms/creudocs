// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef, useRef, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent as ReactKeyboardEvent, ClipboardEvent } from 'react';
import './InputOTP.css';

export type InputOTPSize = 'sm' | 'md' | 'lg';

export interface InputOTPProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Number of boxes. Defaults to 6. */
  length?: number;
  /** Entered code — controlled mode. */
  value?: string;
  /** Initial code — uncontrolled mode. */
  defaultValue?: string;
  /** Called on every code change. */
  onValueChange?: (value: string) => void;
  /** Renders characters as dots. */
  masked?: boolean;
  /** Size. Defaults to "md". */
  size?: InputOTPSize;
  /** Error state. */
  invalid?: boolean;
  /** Disables the field. */
  disabled?: boolean;
  /** Label for screen readers. */
  'aria-label'?: string;
}

const sizeClass: Record<InputOTPSize, string> = {
  sm: 'creu-input-otp--sm',
  md: 'creu-input-otp--md',
  lg: 'creu-input-otp--lg',
};

/** Input OTP — a row of boxes for a one-time code. A character typed into a box
 *  moves focus to the next one, Backspace steps back, and pasting a code
 *  spreads it across the boxes from the start. */
export const InputOTP = forwardRef<HTMLDivElement, InputOTPProps>(function InputOTP(
  {
    length = 6,
    value,
    defaultValue = '',
    onValueChange,
    masked,
    size = 'md',
    invalid,
    disabled,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState(() => defaultValue.slice(0, length));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const current = value !== undefined ? value.slice(0, length) : internalValue;

  const commit = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  const focusBox = (index: number) => {
    inputsRef.current[Math.max(0, Math.min(length - 1, index))]?.focus();
  };

  const setCharAt = (index: number, char: string) => {
    const chars = current.padEnd(length, ' ').split('');
    chars[index] = char;
    const next = chars.join('').trimEnd();
    commit(next);
    return next;
  };

  const handleChange = (index: number, raw: string) => {
    if (raw === '') {
      setCharAt(index, ' ');
      return;
    }
    const char = raw.slice(-1);
    setCharAt(index, char);
    if (index < length - 1) focusBox(index + 1);
  };

  const handleKeyDown = (index: number, event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && (current[index] ?? '') === '') {
      event.preventDefault();
      const prev = index - 1;
      if (prev >= 0) {
        setCharAt(prev, ' ');
        focusBox(prev);
      }
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusBox(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\s+/g, '').slice(0, length);
    if (!pasted) return;
    commit(pasted);
    focusBox(Math.min(pasted.length, length - 1));
  };

  const classes = ['creu-input-otp', sizeClass[size]];
  if (className) classes.push(className);

  return (
    <div
      ref={ref}
      role="group"
      className={classes.join(' ')}
      data-invalid={invalid || undefined}
      data-disabled={disabled || undefined}
      {...rest}
    >
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          ref={(node) => {
            inputsRef.current[index] = node;
          }}
          type={masked ? 'password' : 'text'}
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          className="creu-input-otp__box"
          value={current[index] ?? ''}
          disabled={disabled}
          aria-label={`${rest['aria-label'] ?? 'Verification code'} — character ${index + 1}`}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          onFocus={(event) => event.target.select()}
        />
      ))}
    </div>
  );
});
