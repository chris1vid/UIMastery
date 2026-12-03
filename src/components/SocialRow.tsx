import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SendButton from '../components/SendButton'
import SocialIcon from '../components/SocialIcon'

const SocialRow = () => {
  return (
    <View>
      <SocialIcon/>
      <SendButton style={{align:'right'}}/>
    </View>
  )
}

export default SocialRow

const styles = StyleSheet.create({})