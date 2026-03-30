import { View, Text } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

const signin = () => {
  return (
    <View>
      <Text>sign-in</Text>
      <Link href="/(auth)/sign-up" className="mt-4 text-lg text-gray-700">
        Go to Sign Up
      </Link>
      <Link href="/(tabs)" >
              Go to Subscriptions
            </Link>
    </View>
  )
}

export default signin