import { all } from "redux-saga/effects";
import { charactersSaga } from "./charactersSaga";
import { favoritesSaga } from "./favoritesSaga";

export default function* rootSaga() {
  yield all([charactersSaga(), favoritesSaga()]);
}
