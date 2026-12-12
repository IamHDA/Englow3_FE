import { Redirect, Stack } from "expo-router";

import { isBackOfficeRole, useAuth } from "@/features/auth/AuthProvider";
import { stackScreenOptions } from "@/ui/navigation";

/** Back office: staff and administrators only. The backend checks every call as well. */
export default function AdminLayout() {
  const { me } = useAuth();
  if (!isBackOfficeRole(me?.role)) return <Redirect href="/" />;
  return <Stack screenOptions={stackScreenOptions} />;
}
