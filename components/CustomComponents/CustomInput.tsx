import { Colors } from '@/constants/theme';
import { Eye, EyeOff } from 'lucide-react-native';
import React, { useState } from 'react';
import { StyleSheet, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';

interface CustomInputProps extends TextInputProps {
    label: string;
    isPassword?: boolean;
    containerStyles?: string;
}

const CustomInput: React.FC<CustomInputProps> = ({
    label,
    isPassword = false,
    containerStyles = "",
    value,
    placeholder,
    ...props
}) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View
            className={`w-full bg-white border rounded-full px-4 py-4 mb-4 ${isFocused ? 'border-primary' : 'border-gray-200'} ${containerStyles}`}
        >
            <View className="flex-row items-center">
                <TextInput
                    className="flex-1 text-base font-semibold"
                    style={styles.input}
                    value={value}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.grayPlaceholder}
                    secureTextEntry={isPassword && !isPasswordVisible}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    autoCapitalize="none"
                    underlineColorAndroid="transparent"
                    scrollEnabled={false}
                    multiline={false}
                    numberOfLines={1}
                    {...props}
                />

                {isPassword && (
                    <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                        {isPasswordVisible ? (
                            <EyeOff size={24} color={Colors.grayLight} />
                        ) : (
                            <Eye size={24} color={Colors.grayLight} />
                        )}
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

export default CustomInput;

const styles = StyleSheet.create({
    input: {
        color: Colors.black,
        fontSize: 16,
        paddingVertical: 0,
        textAlignVertical: 'center',
    },
});
