import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const PayMethod = () => {
  return (
    <View>
        <FontAwesome6 name="money-bill-transfer" size={24} color="black" />
      
    </View>
    <Text style={styles.label}>Cash</Text>
  )
}

export default PayMethod

const styles = StyleSheet.create({
    label:{
    fontSize: 14,
    color:"#ff3eee"
    },

    card:{
        backgroundColor:"#F0F5FA"
    }
})