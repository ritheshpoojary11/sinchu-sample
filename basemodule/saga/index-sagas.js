import AuthSaga from '@/appmodule/authmodule/redux/saga/authsaga';
import { all } from 'redux-saga/effects';

export default function* IndexSaga() {
    yield all([AuthSaga()]);
}
