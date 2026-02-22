import { useTheme } from '@/hooks/use-theme';
import { CustomHeaderProps } from '@/lib/types';
import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Typography from './Typography';



const CustomHeader: React.FC<CustomHeaderProps> = ({
    title,
    showBackButton = true,
    onBackPress,
    iconColor,
    titleColor = 'text-text',
    rightComponent,
}) => {
    const { iconBgColor } = useTheme();
    const handleBackPress = () => {
        if (onBackPress) {
            onBackPress();
        } else {
            router.back();
        }
    };

    return (
        <View className="flex-row items-center justify-between px-4 py-3">
            {/* Left - Back Button */}
            <View className="w-10">
                {showBackButton && (
                    <TouchableOpacity onPress={handleBackPress} className="p-1">
                        <ChevronLeft size={28} color={iconColor ?? iconBgColor} />
                    </TouchableOpacity>
                )}
            </View>

            {/* Center - Title */}
            <View className="flex-1 items-center">
                {title && (
                    <Typography variant="h4" color={titleColor} classname="font-semibold">
                        {title}
                    </Typography>
                )}
            </View>

            {/* Right - Optional Component */}
            <View className="w-10 items-end">
                {rightComponent}
            </View>
        </View>
    );
};

export default CustomHeader;
