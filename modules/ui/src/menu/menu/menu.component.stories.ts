import type { Meta, StoryObj } from '@storybook/angular';
import { Copy, Download, Eye, LucideAngularModule, Pencil, Settings, Trash2 } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { IV_ITEM_COMPONENTS } from '../../common';
import { IvTagComponent } from '../../tag';
import { IV_MENU_COMPONENTS, IvMenuComponent } from '../index';

const meta: Meta<IvMenuComponent> = {
  title: 'UI/IvMenu',
  component: IvMenuComponent,
  tags: ['autodocs'],
  args: {
    placement: 'bottom-start',
    offset: 6,
    closeOnSelect: true,
    closeOnOutsideClick: true,
    closeOnEscape: true,
    matchAnchorWidth: false,
    ariaLabel: 'Actions menu',
  },
};

export default meta;
type Story = StoryObj<IvMenuComponent>;

export const Default: Story = {
  render: (args) => ({
    props: {
      ...args,
      open: false,
      eyeIcon: Eye,
      pencilIcon: Pencil,
      copyIcon: Copy,
      downloadIcon: Download,
      settingsIcon: Settings,
      trashIcon: Trash2,
    },
    moduleMetadata: {
      imports: [...IV_MENU_COMPONENTS, ...IV_ITEM_COMPONENTS, IvButtonComponent, IvTagComponent, LucideAngularModule],
    },
    template: `
      <div #triggerWrap style="display: inline-block;">
        <iv-button (click)="menuRef.toggle(triggerWrap)">Open Menu</iv-button>
      </div>
      <iv-menu
        #menuRef
        [(open)]="open"
        [placement]="placement"
        [offset]="offset"
        [closeOnSelect]="closeOnSelect"
      >
        <iv-menu-group>
          <iv-menu-label>Actions</iv-menu-label>
          <iv-menu-item [active]="true">
            <iv-item-media><lucide-icon [img]="eyeIcon" [size]="16" /></iv-item-media>
            <iv-item-title>View details</iv-item-title>
          </iv-menu-item>
          <iv-menu-item>
            <iv-item-media><lucide-icon [img]="pencilIcon" [size]="16" /></iv-item-media>
            <iv-item-title>Edit item</iv-item-title>
            <iv-item-trailing><iv-tag size="xs" tone="primary">Beta</iv-tag></iv-item-trailing>
          </iv-menu-item>
          <iv-menu-item>
            <iv-item-media><lucide-icon [img]="copyIcon" [size]="16" /></iv-item-media>
            <iv-item-title>Duplicate</iv-item-title>
          </iv-menu-item>
        </iv-menu-group>
        <iv-menu-separator />
        <iv-menu-group>
          <iv-menu-label>Manage</iv-menu-label>
          <iv-menu-item>
            <iv-item-media><lucide-icon [img]="downloadIcon" [size]="16" /></iv-item-media>
            <iv-item-title>Export</iv-item-title>
          </iv-menu-item>
          <iv-menu-item>
            <iv-item-media><lucide-icon [img]="settingsIcon" [size]="16" /></iv-item-media>
            <iv-item-title>Preferences</iv-item-title>
          </iv-menu-item>
          <iv-menu-item [disabled]="true">
            <iv-item-media><lucide-icon [img]="trashIcon" [size]="16" /></iv-item-media>
            <iv-item-title>Delete</iv-item-title>
          </iv-menu-item>
        </iv-menu-group>
      </iv-menu>
    `,
  }),
};
