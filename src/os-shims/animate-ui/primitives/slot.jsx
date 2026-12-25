import { cloneElement, isValidElement } from 'react';

export function Slot({ children, ...props }) {
  if (isValidElement(children)) {
    return cloneElement(children, {
      ...props,
      ...children.props,
      className: [props.className, children.props.className].filter(Boolean).join(' ') || undefined,
    });
  }
  return <span {...props}>{children}</span>;
}
