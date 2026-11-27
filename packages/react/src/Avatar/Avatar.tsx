/**
 * Avatar and AvatarGroup — thin React wrappers around <ds-avatar> and <ds-avatar-group> (@lit/react createComponent).
 * Adds nothing visual (R6). An avatar fires no events. `<AvatarGroup>` takes `<Avatar>` children and sets their size.
 */
import { createComponent } from '@lit/react';
import * as React from 'react';
import { DsAvatar, DsAvatarGroup } from '@kindling-ds/core';

export const Avatar = createComponent({
  tagName: 'ds-avatar',
  elementClass: DsAvatar,
  react: React,
});

export const AvatarGroup = createComponent({
  tagName: 'ds-avatar-group',
  elementClass: DsAvatarGroup,
  react: React,
});
