import React, { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { AppProvider } from '../state/AppContext';
import { SystemMessages } from './SystemMessages';

vi.mock('@react-spring/web', () => ({
    animated: {
        div: ({ children }: { children: ReactNode }) => <div>{children}</div>,
    },
    useTransition:
        (messages: SystemMessageObject[]) => (func: (style: object, item: SystemMessageObject) => React.ReactNode) =>
            messages.map((it) => func({}, it)),
}));

const wrapper = ({ children }: { children: ReactNode }) => (
    <AppProvider initialMessages={[{ id: 'en-melding', text: 'En melding', dismissable: true }]}>
        {children}
    </AppProvider>
);

describe('SystemMessages', () => {
    it('kan lukkes', async () => {
        render(<SystemMessages />, { wrapper });
        expect(screen.queryByText('En melding')).toBeVisible();

        await userEvent.click(screen.getByRole('button', { name: /Fjern alle meldinger/ }));
        expect(screen.queryByText('En melding')).toBeNull();
    });
});
