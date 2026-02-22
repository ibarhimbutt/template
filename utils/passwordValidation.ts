
/**
 * Validate if passwords match
 */
export const validatePasswords = (password: string, confirmPassword: string): boolean => {
    return password === confirmPassword && password.length > 0;
};

/**
 * Validate email format
 */
export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate OTP is complete
 */
export const validateOtp = (otp: string[]): boolean => {
    return otp.every(digit => digit !== '') && otp.length === 4;
};
