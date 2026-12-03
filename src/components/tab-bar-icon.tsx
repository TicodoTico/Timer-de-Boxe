import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue } from 'react-native';

type TabBarIconProps = {
  name: SymbolViewProps['name'];
  color: ColorValue;
};

export function TabBarIcon({ name, color }: TabBarIconProps) {
  return <SymbolView name={name} tintColor={color} size={26} />;
}
