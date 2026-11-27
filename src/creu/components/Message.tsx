import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './Message.css';

export interface MessageProps extends HTMLAttributes<HTMLDivElement> {
  /** Autor wiadomości. */
  author?: ReactNode;
  /** Avatar przed treścią, zwykle ikona lub inicjały. */
  avatar?: ReactNode;
  /** Czas lub dopisek przy autorze. */
  time?: ReactNode;
  /** Wiadomość własna — wyrównana do prawej, w akcencie Creu. Domyślnie false. */
  own?: boolean;
  /** Treść wiadomości. */
  children?: ReactNode;
}

/** Message — wiadomość czatu z autorem, avatarem i czasem. */
export const Message = function Message({
  author,
  avatar,
  time,
  own = false,
  children,
  className,
  ...rest
}: MessageProps) {
  const contentId = useId();

  const classes = ['creu-message'];
  if (own) classes.push('creu-message--own');
  if (className) classes.push(className);

  return (
    <div className={classes.join(' ')} {...rest}>
      {avatar != null ? <span className="creu-message__avatar" aria-hidden>{avatar}</span> : null}
      <div className="creu-message__stack">
        {author != null || time != null ? (
          <div className="creu-message__meta">
            {author != null ? <span className="creu-message__author">{author}</span> : null}
            {time != null ? <span className="creu-message__time">{time}</span> : null}
          </div>
        ) : null}
        <div id={contentId} className="creu-message__bubble">{children}</div>
      </div>
    </div>
  );
};
