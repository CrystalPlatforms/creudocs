import { useId, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { Button } from './Button';
import { FormField } from './FormField';
import { Rating } from './Rating';
import { Textarea } from './Textarea';
import './Feedback.css';

export interface FeedbackPayload {
  /** Ocena w skali 1..5. */
  rating: number;
  /** Treść komentarza; pusty string gdy nie wpisano. */
  comment: string;
}

export interface FeedbackProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onSubmit'> {
  /** Nagłówek ankiety. Domyślnie "Share your feedback". */
  title?: ReactNode;
  /** Treść pod nagłówkiem. */
  children?: ReactNode;
  /** Wywoływane po wysłaniu oceny i komentarza. */
  onSubmit?: (payload: FeedbackPayload) => void;
  /** Etykieta przycisku wysyłania. Domyślnie "Send feedback". */
  submitLabel?: string;
  /** Komunikat po wysłaniu. Domyślnie "Thanks — your feedback helps us improve.". */
  sentMessage?: ReactNode;
}

/** Feedback — mini-ankieta: ocena gwiazdkami, komentarz, wysyłka. */
export const Feedback = function Feedback({
  title = 'Share your feedback',
  children,
  onSubmit,
  submitLabel = 'Send feedback',
  sentMessage = 'Thanks — your feedback helps us improve.',
  className,
  ...rest
}: FeedbackProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);
  const titleId = useId();

  const classes = ['creu-feedback'];
  if (className) classes.push(className);

  const submit = () => {
    onSubmit?.({ rating, comment: comment.trim() });
    setSent(true);
  };

  return (
    <div className={classes.join(' ')} {...rest}>
      {sent ? (
        <div role="status" className="creu-feedback__sent">{sentMessage}</div>
      ) : (
        <>
          <span id={titleId} className="creu-feedback__title">{title}</span>
          {children != null ? <div className="creu-feedback__body">{children}</div> : null}
          <div className="creu-feedback__rating">
            <Rating max={5} value={rating} onValueChange={setRating} aria-label="Rating" />
          </div>
          <FormField label="Comment (Optional)">
            <Textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Tell us more…"
              rows={3}
            />
          </FormField>
          <div className="creu-feedback__footer">
            <Button variant="accent" size="sm" disabled={rating === 0} onClick={submit}>
              {submitLabel}
            </Button>
          </div>
        </>
      )}
    </div>
  );
};
