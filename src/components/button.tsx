import { Pressable, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { cn } from '@/utils/cn';

const variants = {
  primary: { box: 'bg-accent', text: 'text-black', icon: Colors.black },
  secondary: { box: 'bg-raised', text: 'text-foreground', icon: Colors.foreground },
  danger: { box: 'border border-danger bg-transparent', text: 'text-danger', icon: '#F87171' },
} as const;

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: keyof typeof variants;
  icon?: IconName;
  className?: string;
};

export function Button({ label, onPress, variant = 'primary', icon, className }: ButtonProps) {
  const v = variants[variant];
  return (
    <Pressable
      onPress={onPress}
      className={cn(
        'flex-row items-center justify-center gap-2 rounded-2xl px-5 py-4 active:opacity-70',
        v.box,
        className
      )}>
      {icon ? (
        <View>
          <Icon name={icon} size={18} color={v.icon} />
        </View>
      ) : null}
      <ThemedText type="display" className={cn('text-2xl', v.text)}>
        {label}
      </ThemedText>
    </Pressable>
  );
}
