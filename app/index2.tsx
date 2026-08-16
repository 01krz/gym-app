import { router } from "expo-router";
import { Alert, Button, Platform, Text, View } from "react-native";

export function showAlert(message) {
  if (Platform.OS == "web") {
    window.alert(message);
    router.push("/index3");
  } else {
    Alert.alert(message);
    router.push("/index3");
  }
}

export default function Index2() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>This is the sencond page</Text>
      <Button
        title="Next Page"
        onPress={() => showAlert("You has been moved to page 3")}
        color="#a07f10"
      />
    </View>
  );
}
