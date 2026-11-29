// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useId, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { Button } from './Button';
import { FormField } from './FormField';
import { Rating } from './Rating';
import { Textarea } from './Textarea';
import './Feedback.css';

export interface FeedbackPayload {
  /** Rating on a 1..5 scale. */
  rating: number;
  /** Comment text; an empty string when nothing was typed. */
  comment: string;
}

export interface FeedbackProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onSubmit'> {
  /** Survey heading. Defaults to "Share your feedback". */
  title?: ReactNode;
  /** Content under the heading. */
  children?: ReactNode;
  /** Called after the rating and comment are submitted. */
  onSubmit?: (payload: FeedbackPayload) => void;
  /** Submit button label. Defaults to "Send feedback". */
  submitLabel?: string;
  /** Message shown after submitting. Defaults to "Thanks — your feedback helps us improve.". */
  sentMessage?: ReactNode;
}

/** Feedback — a mini survey: star rating, comment, submit. */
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
