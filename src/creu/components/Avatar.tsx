// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { Children, forwardRef, useEffect, useRef, useState } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconUser } from './icons';
import './Avatar.css';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarShape = 'circle' | 'rounded' | 'square';
export type AvatarVariant = 'neutral' | 'accent';
export type AvatarStatus = 'neutral' | 'accent' | 'destructive';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Image URL. On a load error the avatar falls back to initials or an icon. */
  src?: string;
  /** Alternative text. Falls back to the name; with neither, the avatar is decorative. */
  alt?: string;
  /** Name — source of the initials when there is no image, and of the screen-reader label. */
  name?: string;
  /** Icon instead of the default silhouette when there is no image or name. */
  icon?: ReactNode;
  /** Size. Defaults to "md". */
  size?: AvatarSize;
  /** Shape. Defaults to "circle". */
  shape?: AvatarShape;
  /** Background color behind the initials. Defaults to "neutral". */
  variant?: AvatarVariant;
  /** Status dot in the bottom-right corner. */
  status?: AvatarStatus;
  /** Accessible status name for screen readers. Without it the dot is decorative. */
  statusLabel?: string;
}

/** Initials from a name: first letter of the first and last word ("Ava Stone" → "AS"). */
export const getInitials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  // Array.from instead of slice — safe for non-BMP characters (emoji, ligatures).
  const first = Array.from(words[0])[0] ?? '';
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] ?? '' : '';
  return (first + last).toUpperCase();
};

/**
 * Avatar — image, initials from the name, or icon as successive fallbacks.
 * Accessible name: `alt`, then `name`; with neither the avatar is decorative (aria-hidden).
 */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  {
    src,
    alt,
    name,
    icon,
    size = 'md',
    shape = 'circle',
    variant = 'neutral',
    status,
    statusLabel,
    className,
    ...rest
  },
  ref,
) {
  // State stored together with the URL: a src change returns to the loading state on its own,
  // with no effect needed to reset it.
  const [settledFor, setSettledFor] = useState<{ src: string; state: 'loaded' | 'error' } | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const settled = settledFor != null && settledFor.src === src ? settledFor.state : null;
  const failed = settled === 'error';
  const loaded = settled === 'loaded';
  const showImage = src != null && !failed;

  // A cached image can already be ready before React attaches onLoad — check complete.
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !src || !showImage || !img.complete) return;
    setSettledFor({ src, state: img.naturalWidth > 0 ? 'loaded' : 'error' });
  }, [src, showImage]);

  // Label: alt (empty counts as decorative), then name; whitespace alone doesn't count.
  const label =
    alt !== undefined
      ? alt.trim() || undefined
      : name?.trim()
        ? name
        : undefined;
  const initials = name ? getInitials(name) : '';
  const glyph = initials ? initials : icon ?? <IconUser />;

  const classes = [
    'creu-avatar',
    `creu-avatar--${size}`,
    `creu-avatar--${shape}`,
    `creu-avatar--${variant}`,
  ];
  if (status) classes.push('creu-avatar--has-status');
  if (className) classes.push(className);

  return (
    <span
      ref={ref}
      className={classes.join(' ')}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      <span className="creu-avatar__media">
        {showImage ? (
          <img
            ref={imgRef}
            src={src}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="creu-avatar__img"
            data-loaded={loaded || undefined}
            onLoad={() => setSettledFor({ src: src as string, state: 'loaded' })}
            onError={() => setSettledFor({ src: src as string, state: 'error' })}
          />
        ) : null}
        {/* Always underneath: visible while the image loads and after an error. */}
        <span className="creu-avatar__glyph" aria-hidden="true">{glyph}</span>
      </span>
      {status ? (
        <span
          className={`creu-avatar__status creu-avatar__status--${status}`}
          role={statusLabel ? 'img' : undefined}
          aria-label={statusLabel}
          aria-hidden={statusLabel ? undefined : true}
        />
      ) : null}
    </span>
  );
});

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Number of visible avatars (excluding "+N"). Defaults to 5. */
  max?: number;
  /** Total number of avatars; defaults to the number of children. Overflow shows as "+N". */
  total?: number;
  /** Size of the "+N" tile — usually the same as the avatars in the group. Defaults to "md". */
  size?: AvatarSize;
  /** Group label for screen readers. */
  label?: string;
  /** Avatars — usually Avatar. */
  children: ReactNode;
}

/** Avatar Group — overlapping avatars with a "+N" tile for the overflow. */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { max = 5, total, size = 'md', label, className, children, ...rest },
  ref,
) {
  const items = Children.toArray(children);
  const count = total ?? items.length;
  const shown = items.slice(0, Math.max(0, max));
  const overflow = Math.max(0, count - shown.length);

  const classes = ['creu-avatar-group', `creu-avatar-group--${size}`];
  if (className) classes.push(className);

  return (
    <div
      ref={ref}
      className={classes.join(' ')}
      role={label ? 'group' : undefined}
      aria-label={label}
      {...rest}
    >
      {shown.map((child, index) => (
        <span key={index} className="creu-avatar-group__item">{child}</span>
      ))}
      {overflow > 0 ? (
        <span className="creu-avatar-group__item">
          <span
            className={`creu-avatar creu-avatar--${size} creu-avatar--circle creu-avatar--more`}
            role="img"
            aria-label={`${overflow} more`}
          >
            <span className="creu-avatar__media" aria-hidden="true">+{overflow}</span>
          </span>
        </span>
      ) : null}
    </div>
  );
});
