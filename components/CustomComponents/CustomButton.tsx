import { Colors } from '@/constants/theme';
import { CustomButtonProps } from '@/lib/types';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import Typography from './Typography';

const CustomButton: React.FC<CustomButtonProps> = ({
    title,
    variant = 'solid',
    leftIcon,
    rightIcon,
    leftImage,
    rightImage,
    classname = '',
    textStyle = '',
    textColor = 'text-text',
    ...props
}) => {
    const renderLeftContent = () => {
        if (leftImage) {
            return (
                <View className="mr-2">
                    <Image source={leftImage} className='w-9 h-9' resizeMode="contain" />
                </View>
            );
        }
        if (leftIcon) {
            return <View className="mr-2">{leftIcon}</View>;
        }
        return null;
    };

    const renderRightContent = () => {
        if (rightImage) {
            return (
                <View className="ml-2">
                    <Image source={rightImage} className='w-9 h-9' resizeMode="contain" />
                </View>
            );
        }
        if (rightIcon) {
            return <View className="ml-2">{rightIcon}</View>;
        }
        return null;
    };

    const isDisabled = props.disabled;

    if (variant === 'outline') {
        return (
            <TouchableOpacity
                activeOpacity={0.85}
                className={`w-full py-4 rounded-full border ${isDisabled ? 'border-gray-300 bg-gray-50' : 'border-gray-300'} ${classname}`}
                {...props}
            >
                <View className="flex-row items-center justify-center px-4">
                    {renderLeftContent()}
                    <Typography
                        variant="label"
                        color={isDisabled ? 'text-gray-400' : textColor}
                        classname={`font-semibold ${textStyle}`}
                    >
                        {title}
                    </Typography>
                    {renderRightContent()}
                </View>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            activeOpacity={0.85}
            className={`w-full py-4 rounded-full ${isDisabled ? 'bg-gray-300' : 'bg-primary'} ${classname}`}
            {...props}
        >
            {!isDisabled && (
                <LinearGradient
                    colors={[...Colors.gradient.primary]}
                    start={{ x: 0.5, y: 0.7 }}
                    end={{ x: 1, y: 0.7 }}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        borderRadius: 100,
                    }}
                    className='rounded-full'
                />
            )}
            <View className="flex-row items-center justify-center px-4">
                {renderLeftContent()}
                <Typography
                    variant="label"
                    classname={`${isDisabled ? 'text-gray-500' : 'text-white'} font-semibold ${textStyle}`}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                >
                    {title}
                </Typography>
                {renderRightContent()}
            </View>
        </TouchableOpacity>
    );
};

export default CustomButton;

