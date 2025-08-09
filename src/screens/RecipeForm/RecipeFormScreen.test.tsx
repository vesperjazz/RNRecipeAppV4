import { render, waitFor } from '@testing-library/react-native';
import React from 'react';
import { RecipeFormScreen } from './RecipeFormScreen';

// Mock expo-router
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
  }),
  useLocalSearchParams: () => ({}),
}));

// Mock expo-image-picker
jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: jest.fn(() => Promise.resolve({ canceled: false, assets: [{ uri: 'test-image.jpg' }] })),
  MediaTypeOptions: {
    Images: 'Images',
  },
}));

// Mock recipe service
jest.mock('../../services/api', () => ({
  recipeService: {
    createRecipe: jest.fn(() => Promise.resolve({ id: '1', title: 'Test Recipe' })),
    updateRecipe: jest.fn(() => Promise.resolve({ id: '1', title: 'Updated Recipe' })),
    getRecipeById: jest.fn(() => Promise.resolve(null)),
  },
}));

describe('RecipeFormScreen', () => {
  it('renders add recipe form when no ID is provided', async () => {
    const { getByText, getByPlaceholderText } = render(<RecipeFormScreen />);
    
    await waitFor(() => {
      expect(getByText('Add New Recipe')).toBeTruthy();
      expect(getByPlaceholderText('Recipe title')).toBeTruthy();
      expect(getByPlaceholderText('Recipe description')).toBeTruthy();
      expect(getByText('Add Ingredient')).toBeTruthy();
      expect(getByText('Add Step')).toBeTruthy();
    });
  });

  it('renders edit recipe form when ID is provided', async () => {
    // Mock the useLocalSearchParams to return an ID
    jest.doMock('expo-router', () => ({
      useRouter: () => ({
        push: jest.fn(),
        back: jest.fn(),
      }),
      useLocalSearchParams: () => ({ id: '1' }),
    }));

    const { getByText } = render(<RecipeFormScreen />);
    
    await waitFor(() => {
      expect(getByText('Edit Recipe')).toBeTruthy();
    });
  });
});
