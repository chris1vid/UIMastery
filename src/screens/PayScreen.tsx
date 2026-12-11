import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import BackButton from '../components/BackButton'
import PayMethod from '../components/PayMethod'
import BankCardBox from '../components/BankCardBox'
import AddButton from '../components/AddButton'
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { s, vs } from "react-native-size-matters";
const PayScreen = () => {
  return (
    <ScrollView>
      <View style={{flexDirection: 'row'}}>
        <BackButton />
      <Text >Payment Details</Text>
      </View>
      <ScrollView style={{flexDirection:"row"}}>
        <PayMethod title={"Cash"} icon={<FontAwesome6 name="cash-register" size={24} color="black" />}/>
        <PayMethod title={"Credit Card"} icon={<FontAwesome6 name="credit-card" size={24} color="black"/>} />
        <PayMethod isSelected={true} title={"Mastercard"} icon={<FontAwesome6 name="cc-mastercard" size={24} color="black"/>}/>
        <PayMethod title={"Bank"} icon={<FontAwesome6 name="piggy-bank" size={24} color="black"/>} /> 
      </ScrollView>

      <BankCardBox/>

      <AddButton/>
      <View style={{
        flexDirection: "row"
      }}>
          <Text>TOTAL:</Text><Text>$96</Text>
      </View>
      <View style={
          {
        borderColor:"#F0F5FA",
        borderWidth: s(2),
        backgroundColor: "#fff",
        borderRadius: s(10),
        paddingVertical: vs(22),
        justifyContent: "center",
        alignItems: "center",
        margin: s(30),
        marginBottom: s(200)
    }
      }>
        <Text>Pay & Confirm</Text>
      </View>
    </ScrollView>
  ) 
}

export default PayScreen

const styles = StyleSheet.create({

  
})