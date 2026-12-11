import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';
import { s, vs } from "react-native-size-matters";

const AddButton = () => {
  return (
    <View style={{
        borderColor:"#F0F5FA",
        borderWidth: s(2),
        backgroundColor: "#e78354",
        borderRadius: s(10),
        paddingVertical: vs(22),
        margin: s(20),
        justifyContent: "center",
        alignItems: "center"
    }}>
        <Text style={{color: "white"}}><AntDesign name="plus" size={12} color="white" /> Add New</Text>
    </View>
  )
}

export default AddButton

const styles = StyleSheet.create({})