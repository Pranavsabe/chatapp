import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SetupCheckScreen } from "@/screens/SetupCheckScreen";

export type RootStackParamList = {
  SetupCheck: undefined;
  // Auth stack (Module 2), Main tab navigator (Module 4+) get added here
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SetupCheck" component={SetupCheckScreen} />
    </Stack.Navigator>
  );
}
