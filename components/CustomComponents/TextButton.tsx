import React from 'react';
import { TouchableOpacity, TouchableOpacityProps } from 'react-native';
import Typography from './Typography';

interface TextButtonProps extends TouchableOpacityProps {
    title: string;
    color?: string;
    variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'label';
    classname?: string;
}

const TextButton: React.FC<TextButtonProps> = ({
    title,
    color = 'text-primary',
    variant = 'body',
    classname = '',
    ...props
}) => {
    return (
        <TouchableOpacity activeOpacity={0.7} {...props}>
            <Typography
                variant={variant}
                color={color}
                classname={`text-center font-medium ${classname}`}
            >
                {title}
            </Typography>
        </TouchableOpacity>
    );
};

export default TextButton;
