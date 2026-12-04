import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SendButton from '../components/SendButton'
import SocialIcon from '../components/SocialIcon'

const SocialRow = ({title, icon}) => {
  return (
    <View style={{
      flexDirection:"row",
      alignItems:"center",
      borderBottomWidth: 1,
      
      borderBottomColor: "#E4E6E8"
    }}>
      <SocialIcon icons={icon}/>
      <Text style={{
        marginStart: 14,
        flex:1
      }}>{title}
        </Text>
      <SendButton style={{align:'right'}}/>
    </View>
  )
}

export default SocialRow

const styles = StyleSheet.create({})