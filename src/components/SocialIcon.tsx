import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';

const SocialIcon = ({icons}) => {
  return (
    <View style={{
        
        height: 48,
        width: 48,
        borderRadius: 40,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:"#fff"
    }}>    
        <FontAwesome name="{icon}" size={48} color="lightblue" />
    </View>
  )
}

export default SocialIcon

const styles = StyleSheet.create({})