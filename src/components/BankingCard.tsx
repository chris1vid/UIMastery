import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { s, vs } from "react-native-size-matters";

const BankingCard = () => {
  return (
    <View style={styles.card}>
    </View>
  )
}

export default BankingCard

const styles = StyleSheet.create({

    card: {
        width: 327,
        height: vs(157),
        top: s(244),
        left: s(24),
        borderRadius: s(10),
        margin: s(10)
        
    }
})