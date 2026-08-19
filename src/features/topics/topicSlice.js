import { createSlice } from "@reduxjs/toolkit";
import { addQuiz } from "../quizzes/quizzesSlice.js";

const topicSlice = createSlice({
  name: "topics",
  initialState: {
    topics: {
      id1: {
        id: "id1",
        name: "Math",
        icon: "math-icon",
        quizIds: ["quiz1", "quiz2"],
      },
      id2: {
        id: "id2",
        name: "Science",
        icon: "science-icon",
        quizIds: ["quiz3"],
      },
      id3: { id: "id3", name: "History", icon: "history-icon", quizIds: [] },
    },
  },
  reducers: {
    addTopic: (state, action) => {
      const { id, name, icon } = action.payload;
      state.topics[id] = { id, name, icon, quizIds: [] };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(addQuiz, (state, action) => {
      const { id, topicId } = action.payload;
      state.topics[topicId].quizIds.push(id);
    });
  },
});

export const { addTopic } = topicSlice.actions;

export const selectAllTopics = (state) => state.topicSlice.topics;

export const topicSliceReducer = topicSlice.reducer;
export default topicSlice.reducer;
