import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import React from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const HomePageCard = ({bgImage, title, time }) => {
  return (
    <TouchableOpacity>
    <ImageBackground
      style={styles.imageContainer}
      source={{ uri:  bgImage  }}
      imageStyle={styles.images}
    >
      <View style={[StyleSheet.absoluteFill, styles.overlay]} />
      <View>
        <Text style={styles.title}>{title}</Text>
        <View style={{}} />
        </View>
      <View style={{ flexDirection: "row", alignItems: "center", marginTop: "56", marginLeft: "13" }}>
        <FontAwesome name="video-camera" size={24} color="red" />
        <Text style={styles.times}>{time}</Text>
      </View>
    </ImageBackground>
    </TouchableOpacity>
  );
};

export default HomePageCard;

const styles = StyleSheet.create({
  imageContainer: {
    height: 161,
    width: 166,
    borderRadius: 12,
    overflow: "hidden"
  },
  images: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    opacity: 0.8
  },
  times: {
    color: "#FFF",
    fontSize: 12,
    margin: 5,
    marginTop: 0,
    borderRadius: 20
  },
  title: {
    color: "#FFF",
    fontSize: 20,
    margin: 20,
    borderRadius: 20,
    fontWeight: "semibold"
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.4)"
  }
});
