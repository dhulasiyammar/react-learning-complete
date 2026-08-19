import { createSlice } from "@reduxjs/toolkit";
const quizzesSlice = createSlice({
  name: "quizzes",
  initialState: {
    quizzes: {
      id: {
        quizId: "id",
        name: "quizName",
        questionIds: ["questionId1", "questionId2"],
      },
    },
  },
  reducers: {
    addQuiz: (state, action) => {
      const { id, name, topicId, cardIds } = action.payload;
      state.quizzes[id] = { id, name, topicId, cardIds };
    },
  },
});

export const { addQuiz } = quizzesSlice.actions;

export const selectAllQuizzes = (state) => state.quizzesSlice.quizzes;

export const quizzesSliceReducer = quizzesSlice.reducer;
export default quizzesSlice.reducer;
