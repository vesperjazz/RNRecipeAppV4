import { render, RenderOptions } from '@testing-library/react-native';
import React from 'react';
import { AuthProvider } from '../contexts/AuthContext';

// Mock ThemeContext to avoid loading state issues
const mockThemeContext = {
  theme: 'light',
  toggleTheme: jest.fn(),
  isInitialized: true,
};

jest.mock('../contexts/ThemeContext', () => ({
  ThemeProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useTheme: () => mockThemeContext,
}));

interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  includeAuth?: boolean;
}

const AllTheProviders = ({ children, includeAuth = false }: { children: React.ReactNode; includeAuth?: boolean }) => {
  if (includeAuth) {
    return (
      <AuthProvider>
        {children}
      </AuthProvider>
    );
  }
  
  return <>{children}</>;
};

const customRender = (
  ui: React.ReactElement,
  options: CustomRenderOptions = {}
) => {
  const { includeAuth, ...rest } = options;
  
  return render(ui, {
    wrapper: ({ children }) => <AllTheProviders includeAuth={includeAuth}>{children}</AllTheProviders>,
    ...rest,
  });
};

export * from '@testing-library/react-native';
export { customRender as render };

