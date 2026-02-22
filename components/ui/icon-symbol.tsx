import { SymbolWeight } from 'expo-symbols';
import { ChevronRight, Code, Home, LucideIcon, Send } from 'lucide-react-native';
import { OpaqueColorValue, type StyleProp, type ViewStyle } from 'react-native';

/**
 * Add your SF Symbols to Lucide Icons mappings here.
 */
const MAPPING: Record<string, LucideIcon> = {
  'house.fill': Home,
  'paperplane.fill': Send,
  'chevron.left.forwardslash.chevron.right': Code,
  'chevron.right': ChevronRight,
} as const;

type IconSymbolName = keyof typeof MAPPING;

/**
 * An icon component that uses Lucide icons.
 * This ensures a consistent look across platforms.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<ViewStyle>;
  weight?: SymbolWeight;
}) {
  const Icon = MAPPING[name];
  if (!Icon) return null;
  return <Icon color={color as string} size={size} style={style} />;
}
