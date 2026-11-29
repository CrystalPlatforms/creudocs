// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { ButtonGroupContext } from './Button';
import type { ButtonSize } from './Button';
import './ButtonGroup.css';

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Size passed to Buttons inside the group (can be overridden per Button). */
  size?: ButtonSize;
}

export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(function ButtonGroup(
  { size, className, children, ...rest },
  ref,
) {
  const classes = ['creu-button-group'];
  if (className) classes.push(className);

  return (
    <div ref={ref} className={classes.join(' ')} {...rest}>
      <ButtonGroupContext.Provider value={{ size }}>{children}</ButtonGroupContext.Provider>
    </div>
  );
});
