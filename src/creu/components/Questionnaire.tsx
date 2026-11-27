import { useId, useState } from 'react';
import type { FormEvent, HTMLAttributes, ReactNode } from 'react';
import { Button } from './Button';
import { FormField } from './FormField';
import { Input } from './Input';
import { Radio, RadioGroup } from './RadioGroup';
import './Questionnaire.css';

/** Rodzaj pytania: wybór pojedynczy, skala 1–5 albo odpowiedź tekstowa. */
export type QuestionnaireType = 'single' | 'scale' | 'text';

export interface QuestionnaireItem {
  /** Unikalny identyfikator pytania — klucz w wynikach onSubmit. */
  id: string;
  /** Treść pytania. */
  question: ReactNode;
  /** Dopisek pod pytaniem. */
  description?: ReactNode;
  /** Rodzaj pytania. Domyślnie "single". */
  type?: QuestionnaireType;
  /** Opcje dla typu "single". */
  options?: string[];
  /** Pytanie wymagane — blokuje wysyłkę bez odpowiedzi. Domyślnie false. */
  required?: boolean;
  /** Placeholder pola tekstowego. */
  placeholder?: string;
}

export interface QuestionnaireProps extends Omit<HTMLAttributes<HTMLFormElement>, 'onSubmit' | 'title'> {
  /** Nagłówek ankiety. */
  title?: ReactNode;
  /** Lista pytań. */
  items: QuestionnaireItem[];
  /** Etykieta przycisku wysyłania. Domyślnie "Submit". */
  submitLabel?: string;
  /** Otrzymuje odpowiedzi po poprawnej walidacji: { id pytania: odpowiedź }. */
  onSubmit?: (values: Record<string, string>) => void;
}

/** Questionnaire — krótka ankieta: pytania jednokrotnego wyboru, skala, pole tekstowe. */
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
