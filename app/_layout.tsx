import { Stack } from "expo-router";
import "@/global.css";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "../global.css";
import { Provider } from "react-redux";
import { Platform } from 'react-native';

const store = Platform.OS === 'web'
  ? require('@/basemodule/redux/store/ConfigureStore.web').store
  : require('@/basemodule/redux/store/ConfigureStore').store;
export default function RootLayout() {
  return (
    <Provider store={store}>
    <GluestackUIProvider mode="light">
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack>
    </GluestackUIProvider>
    </Provider>
  );
}
