// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useId, useState } from 'react';
import type { FormEvent, HTMLAttributes, ReactNode } from 'react';
import { Button } from './Button';
import { FormField } from './FormField';
import { Input } from './Input';
import { Radio, RadioGroup } from './RadioGroup';
import './Questionnaire.css';

/** Question kind: single choice, a 1-5 scale, or a text answer. */
export type QuestionnaireType = 'single' | 'scale' | 'text';

export interface QuestionnaireItem {
  /** Unique question identifier — the key in onSubmit results. */
  id: string;
  /** Question text. */
  question: ReactNode;
  /** Note below the question. */
  description?: ReactNode;
  /** Question kind. Defaults to "single". */
  type?: QuestionnaireType;
  /** Options for the "single" type. */
  options?: string[];
  /** Required question — blocks submission without an answer. Defaults to false. */
  required?: boolean;
  /** Text field placeholder. */
  placeholder?: string;
}

export interface QuestionnaireProps extends Omit<HTMLAttributes<HTMLFormElement>, 'onSubmit' | 'title'> {
  /** Survey heading. */
  title?: ReactNode;
  /** List of questions. */
  items: QuestionnaireItem[];
  /** Submit button label. Defaults to "Submit". */
  submitLabel?: string;
  /** Receives the answers after validation passes: { question id: answer }. */
  onSubmit?: (values: Record<string, string>) => void;
}

/** Questionnaire — a short survey: single-choice questions, a scale, and a text field. */
export const Questionnaire = function Questionnaire({
  title,
  items,
  submitLabel = 'Submit',
  onSubmit,
  className,
  ...rest
}: QuestionnaireProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [missing, setMissing] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const titleId = useId();

  const classes = ['creu-questionnaire'];
  if (className) classes.push(className);

  const setValue = (id: string, value: string) => {
    setValues((current) => ({ ...current, [id]: value }));
    setMissing((current) => current.filter((item) => item !== id));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const gaps = items.filter(
      (item) => (item.required ?? false) && !values[item.id]?.trim(),
    );
    if (gaps.length > 0) {
      setMissing(gaps.map((item) => item.id));
      return;
    }
    onSubmit?.(values);
    setSent(true);
  };

  return (
    <form
      aria-labelledby={title != null ? titleId : undefined}
      noValidate
      className={classes.join(' ')}
      onSubmit={handleSubmit}
      {...rest}
    >
      {title != null ? (
        <span id={titleId} className="creu-questionnaire__title">{title}</span>
      ) : null}
      {sent ? (
        <div role="status" className="creu-questionnaire__sent">
          Thanks — your answers were recorded.
        </div>
      ) : (
        <>
          {items.map((item) => {
            const type: QuestionnaireType = item.type ?? 'single';
            const invalid = missing.includes(item.id);
            return (
              <div key={item.id} className="creu-questionnaire__item">
                <FormField
                  label={item.question}
                  description={item.description}
                  required={item.required}
                  error={invalid ? 'This question is required.' : undefined}
                >
                  {type === 'single' ? (
                    <RadioGroup
                      aria-label={typeof item.question === 'string' ? item.question : item.id}
                      value={values[item.id] ?? ''}
                      onValueChange={(value) => setValue(item.id, value)}
                    >
                      {(item.options ?? []).map((option) => (
                        <Radio key={option} value={option}>{option}</Radio>
                      ))}
                    </RadioGroup>
                  ) : type === 'scale' ? (
                    <RadioGroup
                      orientation="horizontal"
                      aria-label={typeof item.question === 'string' ? item.question : item.id}
                      value={values[item.id] ?? ''}
                      onValueChange={(value) => setValue(item.id, value)}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Radio key={n} value={String(n)}>{n}</Radio>
                      ))}
                    </RadioGroup>
                  ) : (
                    <Input
                      value={values[item.id] ?? ''}
                      placeholder={item.placeholder}
                      onChange={(event) => setValue(item.id, event.target.value)}
                    />
                  )}
                </FormField>
              </div>
            );
          })}
          <div className="creu-questionnaire__footer">
            <Button type="submit" variant="accent" size="sm">
              {submitLabel}
            </Button>
          </div>
        </>
      )}
    </form>
  );
};
