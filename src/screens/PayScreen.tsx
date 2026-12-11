import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BackButton from '../components/BackButton'
import PayMethod from '../components/PayMethod'
import BankCardBox from '../components/BankCardBox'
import AddButton from '../components/AddButton'
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const PayScreen = () => {
  return (
    <View>
      <View style={{flexDirection: 'row'}}>
        <BackButton />
      <Text >Payment Details</Text>
    </View>
      <View style={{flexDirection:"row"}}>
        <PayMethod title={"Cash"} icon={<FontAwesome6 name="cash-register" size={24} color="black" />}/>
        <PayMethod title={"Credit Card"} icon={<FontAwesome6 name="credit-card" size={24} color="black"/>} />
        <PayMethod isSelected={true} title={"Mastercard"} icon={<FontAwesome6 name="cc-mastercard" size={24} color="black"/>}/>
        <PayMethod title={"Bank"} icon={<FontAwesome6 name="piggy-bank" size={24} color="black"/>} /> 
      </View>

      <BankCardBox/>

      <AddButton/>
      <View>
          <Text>TOTAL:</Text><Text>$96</Text>
      </View>
      <View style={
        
      }>
        <Text>Pay & Confirm</Text>
      </View>
    </View>
  ) 
}

export default PayScreen

const styles = StyleSheet.create({

  
})