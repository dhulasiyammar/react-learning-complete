import { configureStore } from "@reduxjs/toolkit";
// import reducers
import { topicSliceReducer } from "../features/topics/topicSlice.js";
import { quizzesSliceReducer } from "../features/quizzes/quizzesSlice.js";
import { cardsSliceReducer } from "../features/cards/cardsSlice.js";
export default configureStore({
  reducer: {
    topicSlice: topicSliceReducer,
    quizzesSlice: quizzesSliceReducer,
    cardsSlice: cardsSliceReducer,
  },
});
