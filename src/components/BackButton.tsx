import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import Entypo from '@expo/vector-icons/Entypo';

const BackButton = () => {
  return (
    <View style={{
    marginTop: 30,
    paddingHorizontal: 20}}>
    <TouchableOpacity style={styles.back} >
      <Entypo name="chevron-left" size={24} color="black" />

    </TouchableOpacity>
    </View>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  back: {
    height: 32,
    width: 32,
    borderRadius: 16,
    backgroundColor: "#ECF0F7",
    justifyContent: "center",
    alignItems: "center",
    
  }
});
