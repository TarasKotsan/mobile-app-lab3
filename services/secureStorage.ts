import * as SecureStore from 'expo-secure-store';

export const saveAuthToken = async (token: string): Promise<void> => {
  await SecureStore.setItemAsync('auth_token', token);
};

export const getAuthToken = async (): Promise<string | null> => {
  return await SecureStore.getItemAsync('auth_token');
};

export const deleteAuthToken = async (): Promise<void> => {
  await SecureStore.deleteItemAsync('auth_token');
};