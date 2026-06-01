export type AppTheme = {
  mode: 'light' | 'dark';
  colors: {
    background: string;
    card: string;
    text: string;
    primary: string;
    error: string;
    border: string;
    muted: string;
  };
};

export const lightTheme: AppTheme = {
  mode: 'light',
  colors: {
    background: '#FFFFFF',
    card: '#F8F8F8',
    text: '#111111',
    primary: '#F4C400',
    error: '#DC2626',
    border: '#E5E7EB',
    muted: '#9CA3AF'
  }
};

export const darkTheme: AppTheme = {
  mode: 'dark',
  colors: {
    background: '#000000',
    card: '#111827',
    text: '#F9FAFB',
    primary: '#F4C400',
    error: '#F87171',
    border: '#1F2933',
    muted: '#6B7280'
  }
};