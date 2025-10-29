import {KindeUser} from "@kinde-oss/kinde-auth-nextjs";
import {createSlice, PayloadAction} from "@reduxjs/toolkit";

interface userState {
    isAuthenticate: boolean,
    user: KindeUser | null,
}


const initialState: userState = {
    isAuthenticate: false,
    user: null
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<KindeUser | null>) => {
            state.user = action.payload;
            state.isAuthenticate = !!action.payload;
        }
    }
})

export const {setUser} = userSlice.actions

export default userSlice.reducer