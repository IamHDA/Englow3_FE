import { Stack } from "expo-router";

import { stackScreenOptions } from "@/ui/navigation";

export default function AuthLayout() {
  return (
    <Stack screenOptions={stackScreenOptions}>
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="register" options={{ title: "Tạo tài khoản" }} />
      <Stack.Screen name="forgot" options={{ title: "Quên mật khẩu" }} />
    </Stack>
  );
}
