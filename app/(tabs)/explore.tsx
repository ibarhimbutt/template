import { CustomHeader } from '@/components/CustomComponents'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Explore = () => {
  return (
    <SafeAreaView>
      <CustomHeader title='Explore' showBackButton={false} />
    </SafeAreaView>
  )
}

export default Explore
