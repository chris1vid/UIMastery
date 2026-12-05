import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BackButton from '../components/BackButton'

const PayScreen = () => {
  return (
    <View style={{flexDirection: 'row'}}>
        <BackButton />
      <Text >Payment Details</Text>
    </View>
      <View style={{flexDirection:"row"}}> 
    </View>
  ) 
}

export default PayScreen

const styles = StyleSheet.create({})