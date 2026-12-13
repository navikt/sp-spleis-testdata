import React, { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { AppProvider } from '../state/AppContext';
import { ThemeButton } from './ThemeButton';

const wrapper = ({ children }: { children: ReactNode }) => <AppProvider>{children}</AppProvider>;

describe('ThemeButton', () => {
    it('toggler theme', async () => {
        render(<ThemeButton />, { wrapper });
        await userEvent.click(screen.getByRole('button'));
        expect(localStorage.getItem('theme')).toEqual('dark');

        await userEvent.click(screen.getByRole('button'));
        expect(localStorage.getItem('theme')).toEqual('light');
    });
});
