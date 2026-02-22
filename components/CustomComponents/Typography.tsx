import React from 'react';
import { Text, TextProps } from 'react-native';

interface TypographyProps extends TextProps {
    variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'label';
    color?: string;
    classname?: string;
}

const Typography: React.FC<TypographyProps> = ({
    variant = 'body',
    color = 'text-white',
    classname = '',
    style,
    children,
    ...props
}) => {
    // Check if classname includes a font-weight class to allow overrides
    const hasFontOverride = /font-(regular|medium|semiBold|bold|extraBold|black)/.test(classname);

    // Define base styles for each variant using Tailwind classes
    const getVariantStyles = () => {
        switch (variant) {
            case 'h1':
                return hasFontOverride ? 'text-6xl leading-2 pt-4' : 'text-6xl font-black leading-2 pt-4';
            case 'h2':
                return hasFontOverride ? 'text-3xl' : 'text-3xl font-bold';
            case 'h3':
                return hasFontOverride ? 'text-2xl' : 'text-2xl font-semiBold';
            case 'h4':
                return hasFontOverride ? 'text-xl' : 'text-xl font-semiBold';
            case 'body':
                return hasFontOverride ? 'text-base' : 'text-base font-regular';
            case 'caption':
                return hasFontOverride ? 'text-sm text-gray-400' : 'text-sm text-gray-400 font-regular';
            case 'label':
                return hasFontOverride ? 'text-lg' : 'text-lg font-medium';
            default:
                return hasFontOverride ? 'text-base' : 'text-base font-regular';
        }
    };

    return (
        <Text
            className={`${getVariantStyles()} ${color} ${classname}`}
            style={style}
            {...props}
        >
            {children}
        </Text>
    );
};

export default Typography;
