import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TABLE_COMPONENTS, IvTableCaptionComponent } from '../index';

const meta: Meta<IvTableCaptionComponent> = {
  title: 'UI/Table/IvTableCaption',
  component: IvTableCaptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTableCaptionComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TABLE_COMPONENTS] },
    template: `<iv-table><iv-table-caption>Orders Summary</iv-table-caption></iv-table>`,
  }),
};
