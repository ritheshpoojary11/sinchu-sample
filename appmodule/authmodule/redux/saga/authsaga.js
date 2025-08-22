import { call, put, all, takeLeading } from "redux-saga/effects";
import {
  signInEmailPassword,
  signInEmailPasswordSuccess,
  signInEmailPasswordFailure,
  logout,
} from "../reducer/authreducer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthNetwork } from "@/appmodule/authmodule/network/authnetwork";
import GenericToast from "@/components/customcomponents/tab/Toast"; // 👈 import your toast

function* handleSignInEmailPassword(action) {
  try {
    console.log("🚀 Login payload:", action.payload);

    const response = yield call(AuthNetwork.adminSignIn, action.payload);

    console.log("✅ Raw API response:", response);

    const ok = response?.status === 200 && response?.data?.status === "success";
    const access = response?.data?.data?.access;
    const refresh = response?.data?.data?.refresh;

    if (ok) {
      if (access)
        yield call([AsyncStorage, AsyncStorage.setItem], "accessToken", String(access));
      if (refresh)
        yield call([AsyncStorage, AsyncStorage.setItem], "refreshToken", String(refresh));

      yield put(signInEmailPasswordSuccess({ user: response?.data?.data }));

      // 👇 Success toast
      GenericToast.success({
        title: "Login successful",
        message: response?.data?.message || "You have been logged in successfully",
      });

      console.log("🎉 Login success:", response?.data);
    } else {
      yield put(signInEmailPasswordFailure());

      // 👇 Error toast
      GenericToast.error({
        title: "Login failed",
        message: response?.data?.message || "Invalid credentials",
      });

      console.log("❌ Login failed:", response?.data);
    }
  } catch (err) {
    yield put(signInEmailPasswordFailure());

    // 👇 Error toast for unexpected issues
    GenericToast.error({
      title: "Error",
      message: "Something went wrong. Please try again.",
    });

    console.log("🔥 Saga error:", err);
  }
}

function* handleLogout() {
  try {
    yield call([AsyncStorage, AsyncStorage.removeItem], "accessToken");
    yield call([AsyncStorage, AsyncStorage.removeItem], "refreshToken");

    // 👇 Success toast on logout
    GenericToast.success({
      title: "Logged out",
      message: "You have been logged out successfully",
    });

    console.log("👋 Logged out");
  } catch (err) {
    // 👇 Error toast on logout failure
    GenericToast.error({
      title: "Error",
      message: "Failed to log out",
    });

    console.log("🔥 Logout error:", err);
  }
}

function* AuthSaga() {
  yield all([
    takeLeading(signInEmailPassword.type, handleSignInEmailPassword),
    takeLeading(logout.type, handleLogout),
  ]);
}

export default AuthSaga;
