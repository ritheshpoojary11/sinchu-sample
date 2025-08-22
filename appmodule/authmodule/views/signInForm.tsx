import React, { useState, useEffect, useRef } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  View,
  Pressable as RNPressable,
  TextInput,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/basemodule/redux/store/ConfigureStore";

import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Pressable as GSPressable } from "@/components/ui/pressable";

import {
  signInEmailPassword as signInEmailPasswordAction,
} from "@/appmodule/authmodule/redux/reducer/authreducer";
import {
  selectSignInEmailPassword,
} from "@/appmodule/authmodule/redux/reducer/authselector";

import { Mail, Lock, Eye, EyeOff } from "lucide-react-native";
import { resetState } from "@/basemodule/redux/actions/BaseAction";

// ---- Validation Schema ----
const SignInSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters.")
    .max(128, "Password is too long."),
});
type SignInForm = z.infer<typeof SignInSchema>;

// Wrapper that does NOT dismiss keyboard on web (prevents blur-steal)
const Wrapper: React.ComponentType<any> =
  Platform.OS === "web" ? View : RNPressable;

export default function SignInScreen() {
  const dispatch1 = useDispatch();

  // Clear auth state on mount
  useEffect(() => {
    dispatch1(resetState());
  }, [dispatch1]);

  const [showPwd, setShowPwd] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<SignInForm>({
    resolver: zodResolver(SignInSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const dispatch = useDispatch<AppDispatch>();
  const signInLoading = useSelector(selectSignInEmailPassword);

  const onSubmit = (values: SignInForm) => {
    if (!values.email || !values.password) return;
    dispatch(signInEmailPasswordAction(values));
  };

  // --- Focus fix (web) ---
  const emailRef = useRef<TextInput>(null);
  useEffect(() => {
    if (Platform.OS === "web") {
      // Delay to run after hydration/layout to avoid lost focus
      const id = setTimeout(() => {
        emailRef.current?.focus();
      }, 50);
      return () => clearTimeout(id);
    }
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={{ flex: 1 }}
    >
      <Wrapper
        onPress={Platform.OS === "web" ? undefined : Keyboard.dismiss}
        style={{ flex: 1 }}
      >
        <View className="flex-1 bg-white dark:bg-black px-6 py-8">
          <View className="flex-1 justify-center gap-10">
            {/* Header */}
            <View className="gap-2">
              <Text className="text-3xl font-bold text-black dark:text-white">
                Sign in
              </Text>
              <Text className="text-gray-500 dark:text-gray-400">
                Welcome back! Enter your details to continue.
              </Text>
            </View>

            {/* Email */}
            <View className="gap-2">
              <Text className="text-sm text-gray-600 dark:text-gray-400">
                Email
              </Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { value, onChange, onBlur } }) => (
                  <Input className="rounded-2xl border border-gray-300 dark:border-gray-700">
                    <InputSlot>
                      <InputIcon as={Mail} />
                    </InputSlot>
                    <InputField
                      ref={emailRef}                 // <- keep a hard ref
                      autoFocus={Platform.OS === "web"} // <- ask browser to focus too
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="you@example.com"
                      autoCapitalize="none"
                      autoComplete="email"
                      textContentType="emailAddress"
                      keyboardType="email-address"
                      returnKeyType="next"
                      // optional: keep cursor/text selected on focus if you like
                      // selectTextOnFocus
                      // blurOnSubmit={false}
                    />
                  </Input>
                )}
              />
              {errors.email?.message && (
                <Text className="text-xs text-red-600">
                  {errors.email.message}
                </Text>
              )}
            </View>

            {/* Password */}
            <View className="gap-2">
              <Text className="text-sm text-gray-600 dark:text-gray-400">
                Password
              </Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { value, onChange, onBlur} }) => (
                  <Input className="rounded-2xl border border-gray-300 dark:border-gray-700">
                    <InputSlot>
                      <InputIcon as={Lock} />
                    </InputSlot>
                    <InputField
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="••••••••"
                      secureTextEntry={!showPwd}
                      textContentType="password"
                      autoCapitalize="none"
                      returnKeyType="done"
                      onSubmitEditing={handleSubmit(onSubmit)}
                    />
                    <InputSlot>
                      <GSPressable onPress={() => setShowPwd((s) => !s)}>
                        <InputIcon as={showPwd ? EyeOff : Eye} />
                      </GSPressable>
                    </InputSlot>
                  </Input>
                )}
              />
              {errors.password?.message && (
                <Text className="text-xs text-red-600">
                  {errors.password.message}
                </Text>
              )}
            </View>

            {/* Submit */}
            <Button
              size="lg"
              action="primary"
              isDisabled={!isValid || isSubmitting || signInLoading}
              onPress={handleSubmit(onSubmit)}
              className="rounded-2xl bg-blue-600"
            >
              <ButtonText className="text-white">
                {signInLoading ? "Signing in..." : "Sign In"}
              </ButtonText>
            </Button>
          </View>
        </View>
      </Wrapper>
    </KeyboardAvoidingView>
  );
}
