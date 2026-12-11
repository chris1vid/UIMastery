import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';
import { s, vs } from "react-native-size-matters";

const AddButton = () => {
  return (
    <View style={{
        borderColor:"#F0F5FA",
        borderWidth: s(2),
        backgroundColor: "#fff",
        borderRadius: s(10),
        paddingVertical: vs(22),
        justifyContent: "center",
        alignItems: "center"
    }}>
        <Text><AntDesign name="plus" size={12} color="black" /> Add New</Text>
    </View>
  )
}

export default AddButton

const styles = StyleSheet.create({})