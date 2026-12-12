import type { NativeStackNavigationOptions } from "expo-router";

import { colors } from "@/ui/theme";

/**
 * Shared options for every native `Stack` in the app.
 *
 * On iOS 26+ (Liquid Glass) expo-router makes the stack header transparent by
 * default when no header background is set, so screen content is laid out
 * under the header and the Dynamic Island / notch. `Screen` only pads the left
 * and right edges, so titles, buttons and cards ended up hidden behind the
 * header. An opaque header makes react-native-screens inset the content below
 * it again, as on older iOS and on Android.
 */
export const stackScreenOptions: NativeStackNavigationOptions = {
  headerTransparent: false,
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.primary,
  headerTitleStyle: { color: colors.text },
  headerBackButtonDisplayMode: "minimal",
  contentStyle: { backgroundColor: colors.background },
};
