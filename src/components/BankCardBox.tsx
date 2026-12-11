import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BankingCard from '../components/BankingCard'
import { s, vs } from "react-native-size-matters";

const BankCardBox = () => {
  return (
    <View style={styles.container}>
        <BankingCard/>
        <Text style={{
            color: "#32343E",
            fontSize: s(16),
            fontWeight: "bold",
            marginTop: vs(17),
            margin: s(10)
        }}>No master card added</Text>

        <Text style={{
            color: "#2D2d2d",
            fontSize: 15,
            marginTop: vs(6),
            textAlign: "center"

        }}>
            Click add card to add a new credit card.
        </Text>
    </View>

  )
}

export default BankCardBox

const styles = StyleSheet.create({

    container: {
        backgroundColor: "#F7F8F9",
        borderRadius: s(10),
        marginTop: vs(25),
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: vs(35),
        paddingHorizontal: s(30),
        margin: s(30)
    }
})