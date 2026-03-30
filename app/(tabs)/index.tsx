import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
const SafeAreaView = styled(RNSafeAreaView);


export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
    <View>
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
      <Link href="/onBoarding" className="mt-4 text-lg text-gray-700">
        Go to OnBoarding
      </Link>
      <Link href="/(auth)/sign-in" className="mt-4 text-lg text-gray-700">
        Go to signin
      </Link>
      <Link href="/(auth)/sign-up" className="mt-4 text-lg text-gray-700">
        Go to signup
      </Link>
      <Link href="/subscriptions/claude" className="mt-4 text-lg text-gray-700">
        Go to Subscriptions
      </Link>
      <Link href={{
        pathname: "/subscriptions/[id]",
        params: {id: "gpt"},
      }} className="mt-4 text-lg text-gray-700">
        Go to Subscriptions
      </Link>
      </View>
    </SafeAreaView>
  );
}