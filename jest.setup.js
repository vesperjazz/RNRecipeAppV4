// Mock expo-secure-store for tests
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(() => Promise.resolve('light')),
  setItemAsync: jest.fn(() => Promise.resolve()),
}));

// Mock expo-router for tests
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
  }),
  useLocalSearchParams: () => ({}),
  useGlobalSearchParams: () => ({}),
}));

// Mock expo-image-picker for tests
jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: jest.fn(() => Promise.resolve({ canceled: false, assets: [{ uri: 'test-image.jpg' }] })),
  MediaTypeOptions: {
    Images: 'Images',
  },
  ImagePickerResult: {
    Canceled: 'canceled',
  },
}));

// Mock @expo/vector-icons for tests
jest.mock('@expo/vector-icons', () => ({
  Ionicons: 'Ionicons',
}));

// Mock Alert globally
global.Alert = {
  alert: jest.fn(),
};
