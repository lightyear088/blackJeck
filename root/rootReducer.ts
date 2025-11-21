import { combineReducers, type Reducer } from 'redux';
import { initialState as localizationState } from './localizations/slices/LocalizationSliceModels';
import { initialState as RNGMachineSliceState } from '../src/components/PseudorandomNumberGenerator/slice/RNGMachineSliceModel';
import { initialState as BlackJackSliceState } from '../src/components/BlackJack/slice/BlackJackSliceModel';

export const initialState = {
    localization: localizationState,
    RNGMachine: RNGMachineSliceState,
    BlackJack: BlackJackSliceState
}

export type RootStoreType = typeof initialState;


export const createRootReducer = (): Reducer<RootStoreType> => combineReducers<RootStoreType>({
    localization: localizationState,
    RNGMachine: RNGMachineSliceState,
    BlackJack: BlackJackSliceState
});
