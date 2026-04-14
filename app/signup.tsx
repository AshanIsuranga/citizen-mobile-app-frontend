import { useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { signupUser } from "../services/auth.service";

export default function SignupScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [savedUser, setSavedUser] = useState<any>(null);

  const handleSignup = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const result = await signupUser(username, password);

      console.log("API response:", result);

      setSavedUser(result.user);

      setUsername("");
      setPassword("");

    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View className="flex-1 justify-center px-6 bg-white">

      <Text className="text-3xl font-bold text-center mb-8">
        Sign Up
      </Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        className="border border-gray-300 rounded-xl px-4 py-3 mb-4"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        className="border border-gray-300 rounded-xl px-4 py-3 mb-6"
      />

      <TouchableOpacity
        onPress={handleSignup}
        className="bg-green-500 py-4 rounded-xl"
      >
        <Text className="text-white text-center font-semibold text-lg">
          Sign Up
        </Text>
      </TouchableOpacity>

      {savedUser && (
        <View className="mt-8 p-4 bg-gray-100 rounded-xl">
          <Text className="font-bold mb-2">Saved User:</Text>
          <Text>Username: {savedUser.username}</Text>
        </View>
      )}
    </View>
  );
}