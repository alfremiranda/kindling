/**
 * Code Connect — Button.
 * Maps the Figma "DS · Button" component set (node 8:1054, file llucUVF9uhsKKOhCMVuSpx) to the @ds/react wrapper.
 * `State` is deliberately not mapped: hover/focus/active are CSS states and disabled/loading are booleans in code
 * (button.spec.json behavior[], "the State variant in Figma is documentation, not a prop"). Size values map
 * Small/Medium/Large → sm/md/lg (03 N8a). `full-width` and `type` are code-only and have no Figma property.
 * Web Component tag: <ds-button>.
 */
import figma from '@figma/code-connect';
import { Button, Icon } from '@ds/react';

figma.connect(
  Button,
  'https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=8-1054',
  {
    props: {
      variant: figma.enum('Variant', {
        Primary: 'primary',
        Secondary: 'secondary',
        Outline: 'outline',
        Ghost: 'ghost',
        Danger: 'danger',
      }),
      size: figma.enum('Size', { Small: 'sm', Medium: 'md', Large: 'lg' }),
      leadingIcon: figma.boolean('Leading icon'),
      trailingIcon: figma.boolean('Trailing icon'),
    },
    example: ({ variant, size, leadingIcon, trailingIcon }) => (
      <Button variant={variant} size={size} leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
        {leadingIcon && <Icon slot="leading" name="plus" />}
        Save changes
        {trailingIcon && <Icon slot="trailing" name="arrow-right" />}
      </Button>
    ),
  },
);
