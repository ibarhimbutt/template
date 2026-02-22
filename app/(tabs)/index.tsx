import { CustomHeader } from '@/components/CustomComponents'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Home = () => {
  return (
    <SafeAreaView>
      <CustomHeader title='Home' showBackButton={false} />
    </SafeAreaView>
  )
}

export default Home
