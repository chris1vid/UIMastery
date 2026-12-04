import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import UserProfile from '../components/UserProfile'
import BackButton from '../components/BackButton'
import SocialRow from '../components/SocialRow'
import FontAwesome from '@expo/vector-icons/FontAwesome';

const ContactUsScreen = () => {
  return (
    <View>
    <View style={{marginTop: 50}}>
      
      <BackButton />
      <UserProfile/>
      
    </View>
    <View style={styles.socialContainer}>
      <Text style={styles.socialTitle}>Contact us!</Text>
        <SocialRow title={"WhatsApp"} icon={<FontAwesome name="whatsapp" size={48} color="black" />}/>
        <SocialRow title={"Twitter"} icon={<FontAwesome name="whatsapp" size={48} color="black" />}/>
        <SocialRow title={"Instagram"} icon={<FontAwesome name="whatsapp" size={48} color="black" />}/>
        <SocialRow title={"Snapchat"} icon={<FontAwesome name="whatsapp" size={48} color="black"/>}/>
        <SocialRow title={"Tik Tok"} icon={<FontAwesome name="whatsapp" size={48} color="black" />}/>
      </View>
      </View>
  )
}

export default ContactUsScreen

const styles = StyleSheet.create({

  socialContainer:{
    flex:'1',
    backgroundColor:"#f5f5fa",
    borderRadius:'14',
    paddingHorizontal: '18',
    paddingVertical: '60'
  },
  socialTitle:{
    paddingVertical: '20',
    fontSize: 46,
    fontWeight: 'bold'
  },
  line: {
    height: '5',
    width: '700',
    backgroundColor: "#E4E6E8"
  }
})