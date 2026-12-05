import { StyleSheet, Text, View, TouchableOpacity} from 'react-native'
import {React, useState } from 'react'

const tabsArray = ["Live", "Recorded"]

const CURRENT_BG = "#d67bca"

const CURRENT_TEXT = "#ffffff"

const INACTIVE_TEXT = "#2c2016"

const PageTabs = () => {

    const [activeTab, setActiveTab] = useState('Live')

  return (
    <View style={styles.containers}>
        {
            tabsArray.map((tabName) => {
                return <TouchableOpacity
            style={[styles.tabButton, activeTab === tabName && {backgroundColor: CURRENT_BG}]}
            onPress={() => setActiveTab(tabName)} //This is all IMPORTANT!!!! make sure to memorize!
            >
                <Text>{tabName}</Text>
            </TouchableOpacity>
        })
    };

    </View>
  )
};

export default PageTabs

const styles = StyleSheet.create({

    containers:{
        backgroundColor:"#F5F5F5",
        borderRadius: 12,
        height: 48,
        flexDirection:"row",
        alignItems: 'center'
    },
    tabButton:{
        height: 32,
        flex:1,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    }
})