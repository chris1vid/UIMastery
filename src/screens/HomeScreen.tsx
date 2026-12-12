import { StyleSheet, Text, View, FlatList, ScrollView, Button} from 'react-native'
import React from 'react'
import PageTabs from '../components/PageTabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePageCard from '../components/HomePageCard';
import { dummyData } from "../data/data";
import ContactUsScreen from './screens/ContactUsScreen';

const HomeScreen = () => {
  return (
    <View >
    <View style={{
        paddingTop: '50',
        paddingHorizontal: '16',
        
    }}>
      <Button title="Contact us Screen"
        />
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
    <View>
      <FlatList //this is all important!
        data={dummyData}
        keyExtractor={item => item.id}
        renderItem={({item}) => <HomePageCard bgImage={item.image} title={item.title} time={item.date}/>}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={{marginBottom:16, marginLeft:10, marginRight: 9, justifyContent:"space-between"}}
      />
    </View>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})