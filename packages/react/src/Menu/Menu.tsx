/**
 * Menu and MenuGroup — thin React wrappers around <ds-menu> and <ds-menu-group> (@lit/react createComponent).
 * Adds nothing visual (R6). The trigger goes in the `trigger` slot: `<button slot="trigger">`.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsMenu, DsMenuGroup } from '@kindling-ds/core';

export const Menu = createComponent({
  tagName: 'ds-menu',
  elementClass: DsMenu,
  react: React,
  events: { onDsOpen: 'ds-open', onDsClose: 'ds-close' },
});

export const MenuGroup = createComponent({
  tagName: 'ds-menu-group',
  elementClass: DsMenuGroup,
  react: React,
});
