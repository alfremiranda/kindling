/**
 * Code Connect — Icon.
 * Maps the Figma "DS · Icon" component set (node 63:560) to the @ds/react wrapper.
 * `size` and `label` have no Figma variant (code-only, 03 N8a / icon.spec.json) — the example
 * shows their defaults (`size="md"`, no label) rather than a figma.enum/figma.string binding.
 * Web Component tag: <ds-icon>.
 */
import figma from '@figma/code-connect';
import { Icon } from '@ds/react';

figma.connect(
  Icon,
  'https://www.figma.com/design/llucUVF9uhsKKOhCMVuSpx/Kindling-%E2%80%94-Design-System?node-id=63-560',
  {
    props: {
      name: figma.enum('Name', {
        plus: 'plus',
        minus: 'minus',
        x: 'x',
        check: 'check',
        'chevron-down': 'chevron-down',
        'chevron-up': 'chevron-up',
        'chevron-left': 'chevron-left',
        'chevron-right': 'chevron-right',
        'arrow-left': 'arrow-left',
        'arrow-right': 'arrow-right',
        search: 'search',
        info: 'info',
        'alert-circle': 'alert-circle',
        'alert-triangle': 'alert-triangle',
        'check-circle': 'check-circle',
        loader: 'loader',
        eye: 'eye',
        calendar: 'calendar',
        trash: 'trash',
        'external-link': 'external-link',
        copy: 'copy',
        'more-horizontal': 'more-horizontal',
      }),
    },
    example: (props) => <Icon name={props.name} />,
  },
);
