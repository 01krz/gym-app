import { router } from "expo-router";
import { Alert, Button, Platform, StyleSheet, Text, View } from "react-native";

function showAlert(message) {
  if (Platform.OS == "web") {
    window.alert(message);
    router.push("/lobby");
  } else {
    Alert.alert(message);
    router.push("/lobby");
  }
}

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>This is the main page.</Text>
      <Text>Hello world in second line.</Text>
      <Button
        title="Next Page"
        onPress={() => showAlert("You has been moved to page 2")}
        color="#841584"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    textAlign: "center",
    marginVertical: 8,
  },
});
