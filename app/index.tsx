import { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";


const LoginPage = () => {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const router = useRouter();

const handleLogin = () => {
    Alert.alert("Login", "Email: " + email + "\nPassword: " + password);
    router.push("/profile"); // Navigasi ke profile
 
  };

  return (
    <View style={styles.container}>
    <Text style={styles.title}>Login</Text>
    <TextInput style={styles.input} placeholder="Email" onChangeText={(value) => setEmail(value)} />
    <TextInput style={styles.input} placeholder="Password" secureTextEntry onChangeText={(value) => setPassword(value)} />
    <TouchableOpacity style={styles.button} onPress={handleLogin}>
    <Text style={styles.buttonText}>Login</Text>
    </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
    gap: 20,
    padding: 16,
},
    title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1a1a1a",
    margin: 16,
    textAlign: "center",
},
input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    padding: 16,
},
    button: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 16,
    color: "#ffffff",
    textAlign: "center",
  },
});

export default LoginPage;

