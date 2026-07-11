import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ChatMessage {
  sender: "user" | "ai";
  text: string;
}

interface InteractionState {
  loading: boolean;
  messages: ChatMessage[];
  lastInteractionId: number | null;
}

const initialState: InteractionState = {
  loading: false,
  messages: [],
  lastInteractionId: null,
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,

  reducers: {
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    addMessage(state, action: PayloadAction<ChatMessage>) {
      state.messages.push(action.payload);
    },

    setInteractionId(state, action: PayloadAction<number>) {
      state.lastInteractionId = action.payload;
    },
  },
});

export const {
  setLoading,
  addMessage,
  setInteractionId,
} = interactionSlice.actions;

export default interactionSlice.reducer;