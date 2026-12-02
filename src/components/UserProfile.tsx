import { StyleSheet, Text, View, Image,  } from 'react-native'
import React from 'react'

const UserProfile = () => {
  return (
    <Image
    source={{uri: "https://images.pexels.com/photos/37605828/pexels-photo-37605828.jpeg"}}
    style={styles.avatar}
    />
  )
}

export default UserProfile

const styles = StyleSheet.create({

    avatar:{
        height:32,
        width:32,
        borderRadius: 16,

    }
})