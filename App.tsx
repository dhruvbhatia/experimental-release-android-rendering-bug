import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { FlashList } from "@shopify/flash-list";
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from "react-native-safe-area-context";
import React, { useEffect } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
  Extrapolation,
  useAnimatedScrollHandler,
} from "react-native-reanimated";

const Stack = createNativeStackNavigator();

const ScreenA = ({ navigation }: any) => {
  const rotation = useSharedValue(0);
  const scrollY = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    rotation.value = withRepeat(withTiming(360, { duration: 2000 }), -1);
  }, []);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollY.value,
      [0, 200, 400],
      [1, 1.5, 0.5],
      Extrapolation.CLAMP,
    );

    return {
      transform: [
        { rotate: `${rotation.value}deg` },
        { scale },
        {
          translateY: interpolate(
            opacity.value,
            [0, 1],
            [20, 0],
            Extrapolation.CLAMP,
          ),
        },
      ],
      opacity: opacity.value,
    };
  });

  return (
    <View style={{ flex: 1, backgroundColor: "#ff6b6b" }}>
      <Animated.ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ alignItems: "center", paddingVertical: 30 }}
        onScroll={scrollHandler}
      >
        <Animated.View style={[styles.animatedBox, animatedStyle]}>
          <Text style={styles.text}>🎯</Text>
        </Animated.View>
        <Text style={styles.description}>
          This repro shows a bug when using the React Native "experimental"
          Release Level.{"\n\n"}Tap the button below to navigate to Screen B,
          which should take up the whole screen:
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("ScreenB")}
        >
          <Text style={styles.buttonText}>Navigate to Screen B</Text>
        </TouchableOpacity>
      </Animated.ScrollView>
    </View>
  );
};

const ScreenB = ({ navigation }: any) => {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "navy" }}>
      <View style={{ alignItems: "center", paddingVertical: 50 }}>
        <Text style={styles.text}>Screen B</Text>
        <Text style={styles.description}>
          This screen is loaded but often the height of it is wrong, resulting
          in only part of the screen being visible.{"\n\n"}The navigation is set
          to transparentModal to emphasise the issue (note how we can see part
          of Screen A behind).
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Go back</Text>
        </TouchableOpacity>
      </View>
      {/* Some data to simulate a busy screen */}
      <FlashList
        data={Array.from({ length: 20 }, (_, i) => i)}
        ListHeaderComponent={() => (
          <>
            <Text style={styles.description}>
              A simple Flash List here to simulate a typical screen:
            </Text>
          </>
        )}
        renderItem={({ item }) => (
          <Text style={[styles.text, { marginTop: 20, textAlign: "center" }]}>
            Item {item + 1}
          </Text>
        )}
      />
    </ScrollView>
  );
};

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="ScreenA"
          screenOptions={{
            headerShown: true,
            headerTintColor: "green",
            headerStyle: {
              backgroundColor: "white",
            },
            headerTitleStyle: {
              color: "black",
              fontSize: 20,
            },
            headerBackTitleStyle: {
              fontFamily: "System",
              fontSize: 18,
            },
            headerTitleAlign: "center",
            headerShadowVisible: false,
          }}
        >
          <Stack.Screen
            name="ScreenA"
            component={ScreenA}
            options={{ headerShown: true, headerTitle: "Screen A" }}
          />
          <Stack.Screen
            name="ScreenB"
            component={ScreenB}
            options={{
              animation: "slide_from_right",
              presentation: "transparentModal",
              headerShown: true,
              headerTitle: "Screen B",
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    backgroundColor: "#d63447",
    paddingVertical: 20,
    paddingTop: 50,
    alignItems: "center",
  },
  headerText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
  button: {
    marginTop: 20,
    paddingHorizontal: 30,
    paddingVertical: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
  },
  description: {
    fontSize: 16,
    fontWeight: "600",
    color: "white",
    margin: 16,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  item: {
    marginTop: 20,
    padding: 15,
  },
  animatedBox: {
    width: 80,
    height: 80,
    backgroundColor: "#fff",
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
});
