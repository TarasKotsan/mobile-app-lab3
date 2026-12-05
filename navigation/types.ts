import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { NavigationProp, useNavigation } from '@react-navigation/native';

export type RootStackParamList = {
  Login: undefined;
  Home: { username: string };
};

export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const useAppNavigation = () => {
  return useNavigation<NavigationProp<RootStackParamList>>();
};