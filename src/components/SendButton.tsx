import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import FontAwesome from '@expo/vector-icons/FontAwesome';

const SendButton = () => {
  return (
    <TouchableOpacity>
        <FontAwesome name="telegram" size={48} color="lightblue" />
    </TouchableOpacity>
  )
}

export default SendButton

const styles = StyleSheet.create({})