import { createSlice } from "@reduxjs/toolkit";

const cardsSlice = createSlice({
  name: "cards",
  initialState: {
    cards: {
      id: {
        id: "id",
        front: "question",
        back: "answer",
      },
    },
  },
  reducers: {
    addCard: (state, action) => {
      const { id, front, back } = action.payload;
      state.cards[id] = { id, front, back };
    },
  },
});

export const { addCard } = cardsSlice.actions;

export const selectAllCards = (state) => state.cardsSlice.cards;
export const selectCardById = (state, id) => state.cardsSlice.cards[id];

export const cardsSliceReducer = cardsSlice.reducer;
export default cardsSlice.reducer;
