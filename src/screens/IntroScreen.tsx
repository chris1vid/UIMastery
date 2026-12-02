import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import FoodLogo from '../assets/FoodLogo'
import SplashArt from '../assets/SplashArt'

const IntroScreen = () => {
  return (
    <View style={{
        flex:1,
        justifyContent:'center',
        alignItems:'center'

      }}>
      <Text>IntroScreen</Text>
      <FoodLogo />
      <SplashArt style={{
        position:'absolute',
        bottom:0,
        right:0
      }}/>
    </View>
  )
}

export default IntroScreen

const styles = StyleSheet.create({})