import { images } from '@/assets'
import { CustomButton, CustomHeader, CustomInput, Divider, OTPInput, TextButton, Typography } from '@/components/CustomComponents'
import { Colors } from '@/constants/theme'
import { router } from 'expo-router'
import { ArrowRight } from 'lucide-react-native'
import React, { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Index = () => {
  const [otp, setOtp] = useState<string[]>(['', '', '', '']);
  return (
    <SafeAreaView className='flex-1 bg-background'>

      <CustomHeader title='Index' showBackButton={false} />

      <View className='p-5 gap-3'>

        {/* Typography */}
        <Typography color='text-primary' variant='h1'>Hello</Typography>
        <Typography color='text-primary' variant='h2'>Hello</Typography>
        <Typography color='text-primary' variant='h3'>Hello</Typography>
        <Typography color='text-primary' variant='h4'>Hello</Typography>
        <Typography color='text-primary' variant='label'>Hello</Typography>
        <Typography color='text-primary' variant='body'>Hello</Typography>
        <Typography color='text-primary' variant='caption'>Hello</Typography>

        {/* Buttons */}
        <CustomButton title='Hello' rightImage={images.google} leftIcon={<ArrowRight size={28} color={Colors.white} />} />
        <CustomButton onPress={() => router.push('/(tabs)')} title='Navigate to tabs' variant='outline' />
        <TextButton title='Hello' />


        {/* Custom Inputs */}
        <CustomInput label='Email' placeholder='Enter your email' value='' onChangeText={() => { }} />
        <CustomInput label='Password' placeholder='Enter your password' value='' onChangeText={() => { }} isPassword />

        {/* Divider */}
        <Divider />


        {/* OTP Input */}
        <OTPInput value={otp} onChange={setOtp} />
      </View>
    </SafeAreaView>
  )
}

export default Index

const styles = StyleSheet.create({})