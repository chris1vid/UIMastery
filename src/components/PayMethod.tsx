import { StyleSheet, Text, View } from "react-native";
import React, { FC, ReactNode } from "react";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { s, vs } from "react-native-size-matters";

interface PayMethodCardProps {
  isSelected?: boolean;
  title: string;
  icon: ReactNode;
}
const PayMethod : FC<PayMethodCardProps> = ({ isSelected = false, title, icon }) => {
  return (
    <View style={{ width: s(85) }}>
      {isSelected && (<View style={styles.checkmarkContainer}>
          
          <FontAwesome6 name="check-circle" size={24} color="white" />
        </View>
      )}

      <View style={[styles.card, isSelected && styles.selectedCardStyle]}>
        {icon}
      </View>
      <Text style={styles.label}>{title}</Text>
    </View>
  )
}



//{ isSelected && <View style={[styles.card, isSelected && styles.selectedCardStyle, styles.checkmarkContainer]}></View>}

export default PayMethod;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f0f5fa",
    borderRadius: s(10),
    weight: s(400),
    width: s(82),
    height: s(62),
    justifyContent: "center",
    marginTop: s(30),
    alignItems: "center"
  },
  label: {
    fontSize: 14,
    color: "#464E57",
    textAlign: "center",
    marginTop: vs(4)
  },
  selectedCardStyle: {
    backgroundColor: "#fff",
    borderWidth: s(2),
    borderColor: "#ff727e"
  },
  row: {
    flexDirection: "row"
  },
  checkmarkContainer: {
    height: s(24),
    width: s(24),
    borderRadius: s(12),
    borderWidth: s(2),
    borderColor: "#fff",
    backgroundColor: "#FF7622",
    position: "absolute",
    zIndex: 1,
    top: s(14),
    right: s(-8),
    justifyContent: "center",
    alignItems: "center"
  }
});
