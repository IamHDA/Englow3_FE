import { Stack } from "expo-router";

import { TourProvider } from "@/features/tour/TourProvider";
import { stackScreenOptions } from "@/ui/navigation";

/** Every signed-in screen. The tabs sit at the bottom of this stack; feature screens push on top. */
export default function AppLayout() {
  return (
    <TourProvider>
      <Stack screenOptions={stackScreenOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* A nested stack with its own headers. */}
        <Stack.Screen name="admin" options={{ headerShown: false }} />
      </Stack>
    </TourProvider>
  );
}
