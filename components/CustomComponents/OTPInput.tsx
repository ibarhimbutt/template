import React, { useRef, useState } from 'react';
import { TextInput, View } from 'react-native';

interface OTPInputProps {
    length?: number;
    value: string[];
    onChange: (otp: string[]) => void;
}

const OTPInput: React.FC<OTPInputProps> = ({
    length = 4,
    value,
    onChange,
}) => {
    const inputRefs = useRef<(TextInput | null)[]>([]);
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

    const handleChange = (text: string, index: number) => {
        const newOtp = [...value];
        newOtp[index] = text;
        onChange(newOtp);

        // Move to next input if text is entered
        if (text && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        // Move to previous input on backspace if current is empty
        if (e.nativeEvent.key === 'Backspace' && !value[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <View className="flex-row justify-around space-x-4">
            {Array.from({ length }).map((_, index) => (
                <View
                    key={index}
                    className={`w-20 h-20 border rounded-xl items-center justify-center ${focusedIndex === index ? 'border-primary border-2' : 'border-gray-300'
                        }`}
                >
                    <TextInput
                        ref={(ref) => { inputRefs.current[index] = ref; }}
                        className="text-2xl font-semibold text-center text-primary w-full h-full"
                        value={value[index] || ''}
                        onChangeText={(text) => handleChange(text.slice(-1), index)}
                        onKeyPress={(e) => handleKeyPress(e, index)}
                        onFocus={() => setFocusedIndex(index)}
                        onBlur={() => setFocusedIndex(null)}
                        keyboardType="number-pad"
                        maxLength={1}
                        selectTextOnFocus
                    />
                </View>
            ))}
        </View>
    );
};

export default OTPInput;
