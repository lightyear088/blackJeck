import { configureStore } from '@reduxjs/toolkit';
import localizationSlice from './localizations/slices/LocalizationSlice'
import RNGMachineSlice from '../src/components/PseudorandomNumberGenerator/slice/RNGMachineslice'
import blackJackSlice from '../src/components/BlackJack/slice/BlackJackSlice'


const store = configureStore({
    reducer: {
        localization: localizationSlice,
        RNGMachine: RNGMachineSlice,
        blackJackSlice: blackJackSlice
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false, // 🚫 отключаем проверку
        }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;