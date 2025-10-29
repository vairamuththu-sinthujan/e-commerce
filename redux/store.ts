import { configureStore } from '@reduxjs/toolkit'
import userReducer from './slice/userSclice'

export const store = () => {
    return configureStore({
        reducer: {
            user: userReducer
        },
    })
}

export type AppStore = ReturnType<typeof store>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']