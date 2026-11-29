// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { useId } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import './Message.css';

export interface MessageProps extends HTMLAttributes<HTMLDivElement> {
  /** Message author. */
  author?: ReactNode;
  /** Avatar before the content, usually an icon or initials. */
  avatar?: ReactNode;
  /** Time or extra note next to the author. */
  time?: ReactNode;
  /** Own message — right-aligned, in the Creu accent. Defaults to false. */
  own?: boolean;
  /** Message content. */
  children?: ReactNode;
}

/** Message — a chat message with author, avatar, and time. */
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
