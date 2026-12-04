import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import PageTabs from '../components/PageTabs';

const HomeScreen = () => {
  return (
    <View style={{
        paddingTop: '50',
        paddingHorizontal: '16',
        
    }}>
      <Text style={{
        color: "#1d150f",
        fontSize: 40,
        fontWeight: "bold",
        marginBottom: 6
      }}>Meditations</Text>

      <Text 
      style={{
        color: "#2c2016",
        fontSize: 20,
        marginBottom: 16,

      }}>Lorem Ipsum is dummy text!</Text>

      <PageTabs/>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})