import { call, put, all, takeLeading } from "redux-saga/effects";
import {
  signInEmailPassword,
  signInEmailPasswordSuccess,
  signInEmailPasswordFailure,
  logout,
} from "../reducer/authreducer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthNetwork } from '@/appmodule/authmodule/network/authnetwork';

function* handleSignInEmailPassword(action) {
  try {
    console.log("🚀 Login payload:", action.payload);

    const response = yield call(AuthNetwork.adminSignIn, action.payload);

    console.log("✅ Raw API response:", response);

    const ok = response?.status === 200 && response?.data?.status === "success";
    const access = response?.data?.data?.access;
    const refresh = response?.data?.data?.refresh;

    if (ok) {
      if (access) yield call([AsyncStorage, AsyncStorage.setItem], "accessToken", String(access));
      if (refresh) yield call([AsyncStorage, AsyncStorage.setItem], "refreshToken", String(refresh));

      yield put(signInEmailPasswordSuccess({ user: response?.data?.data }));
      console.log("🎉 Login success:", response?.data);

    } else {
      yield put(signInEmailPasswordFailure());
      console.log("❌ Login failed:", response?.data);
    }
  } catch (err) {
    yield put(signInEmailPasswordFailure());
    console.log("🔥 Saga error:", err);
  }
}

function* handleLogout() {
  try {
    yield call([AsyncStorage, AsyncStorage.removeItem], "accessToken");
    yield call([AsyncStorage, AsyncStorage.removeItem], "refreshToken");
    console.log("👋 Logged out");
  } catch (err) {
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
