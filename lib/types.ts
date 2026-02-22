import { ReactNode } from "react";
import { ImageSourcePropType, TouchableOpacityProps } from "react-native";

export interface CustomButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'solid' | 'outline';
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    leftImage?: ImageSourcePropType;
    rightImage?: ImageSourcePropType;
    imageSize?: number;
    classname?: string;
    textStyle?: string;
    textColor?: string;
}

export interface CustomHeaderProps {
    title?: string;
    showBackButton?: boolean;
    onBackPress?: () => void;
    iconColor?: string;
    titleColor?: string;
    rightComponent?: React.ReactNode;
}