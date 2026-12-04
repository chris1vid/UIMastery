import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import UserProfile from '../components/UserProfile'
import BackButton from '../components/BackButton'
import SocialRow from '../components/SocialRow'

const ContactUsScreen = () => {
  return (
    <View>
    <View style={{marginTop: 50}}>
      
      <BackButton />
      <UserProfile/>
      
    </View>
    <View style={styles.socialContainer}>
      <Text style={styles.socialTitle}>Contact us!</Text>
        <SocialRow/>
        <SocialRow/>
        <SocialRow/>
        <SocialRow/>
        <SocialRow/>
      </View>
      </View>
      //<View style={{styles.line}}/>
  )
}

export default ContactUsScreen

const styles = StyleSheet.create({

  socialContainer:{
    flex:'1',
    backgroundColor:"#f5f5fa",
    borderRadius:'14',
    paddingHorizontal: '18',
    paddingVertical: '20'
  },
  socialTitle:{
    fontSize: 46,
    fontWeight: 'bold'
  },
  line: {
    height: '5',
    width: '700',
    backgroundColor: "#E4E6E8"
  }
})