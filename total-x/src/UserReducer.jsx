import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  phone: "",
  verificationId: "",
  otp: "",
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  agreed: false,
  uid: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setPhone(state, action) {
      state.phone = action.payload;
    },
    setVerificationId(state, action) {
      state.verificationId = action.payload;
    },
    setOtp(state, action) {
      state.otp = action.payload;
    },
    updateField(state, action) {
      const { field, value } = action.payload;
      state[field] = value;
    },
    setUid(state, action) {
      state.uid = action.payload;
    },
    resetAuth() {
      return initialState;
    },
  },
});

export const { setPhone, setVerificationId, setOtp, updateField, setUid, resetAuth } =
  userSlice.actions;
export default userSlice.reducer;
