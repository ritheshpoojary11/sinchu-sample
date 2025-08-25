import { call, put, all, takeLeading } from "redux-saga/effects";
import {
  signInEmailPassword,
  signInEmailPasswordSuccess,
  signInEmailPasswordFailure,
  logout,
} from "../reducer/authreducer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthNetwork } from "@/appmodule/authmodule/network/authnetwork";
import GenericToast from "@/components/customcomponents/tab/Toast";
import { apiCall } from '@/nadianalytics/network/NetworkWrapper';

// Email/Password Signin Handler with Debug Logs
function* handleSignInEmailPassword(action) {
  try {
    console.log("[AuthSaga] 🚀 Attempting login. Payload:", action.payload);

    const response = yield apiCall(AuthNetwork.adminSignIn, {
      email: action.payload.email,
      password: action.payload.password,
    });

    console.log("[AuthSaga] ✅ Raw API response:", response);

    if (response && response.status === 200 && response.data?.status === 'success') {
      const access = response.data.data?.access;
      const refresh = response.data.data?.refresh;

      if (access) {
        yield call([AsyncStorage, AsyncStorage.setItem], 'access_token', String(access));
        console.log("[AuthSaga] 🔑 Access token saved:", access);
      }
      if (refresh) {
        yield call([AsyncStorage, AsyncStorage.setItem], 'refresh_token', String(refresh));
        console.log("[AuthSaga] 🔄 Refresh token saved:", refresh);
      }
      
      yield put(signInEmailPasswordSuccess({ user: response.data.data }));
      GenericToast.success({
        title: "Login successful",
        message: response.data.message || "You have been logged in successfully",
      });
      console.log("[AuthSaga] 🎉 Login success dispatched to reducer.");
    } else {
      yield put(signInEmailPasswordFailure());
      GenericToast.error({
        title: "Error",
        message: response?.data?.message || 'Failed to login',
      });
      console.log("[AuthSaga] ❌ Login unsuccessful, failure action dispatched.");
    }
  } catch (err) {
    yield put(signInEmailPasswordFailure());
    console.log("[AuthSaga] 🔥 Exception caught during sign-in:", err);

    GenericToast.error({
      title: "Error",
      message: "Something went wrong. Please try again.",
    });
    console.log("[AuthSaga] 🍞 Generic error toast shown for exception.");
  }
}

// Logout Handler with Debug Logs
function* handleLogout() {
  try {
    console.log("[AuthSaga] 🚪 Attempting logout...");
    yield call([AsyncStorage, AsyncStorage.removeItem], "access_token");
    yield call([AsyncStorage, AsyncStorage.removeItem], "refresh_token");
    console.log("[AuthSaga] 🗝️ Tokens removed from storage.");

    GenericToast.success({
      title: "Logged out",
      message: "You have been logged out successfully",
    });
    console.log("[AuthSaga] 👋 Logout success toast shown.");
  } catch (err) {
    console.log("[AuthSaga] 🔥 Exception caught during logout:", err);
    GenericToast.error({
      title: "Error",
      message: "Failed to log out",
    });
    console.log("[AuthSaga] 🍞 Error toast shown for logout failure.");
  }
}

// Main Auth Saga
function* AuthSaga() {
  console.log("[AuthSaga] 🔄 Auth saga initialized, listeners registered.");
  yield all([
    takeLeading(signInEmailPassword.type, handleSignInEmailPassword),
    takeLeading(logout.type, handleLogout),
  ]);
}

export default AuthSaga;
