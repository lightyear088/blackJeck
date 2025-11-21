import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../../../root/rootStore";
import { Card, CardDenominations, GameStatusEnum, initialState, Roles } from "./BlackJackSliceModel";

const blackJackSlice = createSlice({
    name: "blackJackSlice",
    initialState,
    reducers: {
        setCardsDeck: (state, action: PayloadAction<Card[]>) => {
            console.log(action.payload)
            state.cardsDeck = action.payload;
        },
        addCardsDeck: (state, action: PayloadAction<Card>) => {
            console.log(action.payload)
            state.cardsDeck.push(action.payload);
        },
        addCardForDealer: (state) => {
            const card = state.cardsDeck.pop();
            if (card) {
                state.dealersCards.push(card);
                state.amountDealersPoints += card.value;

                // Если перебор (>21) — пробуем уменьшить значение одного туза с 11 на 1
                if (state.amountDealersPoints > 21) {
                    const ace = state.dealersCards.find(c => c.denomination === CardDenominations.ACE && c.value === 11);
                    if (ace) {
                        ace.value = 1;
                        state.amountDealersPoints -= 10; // уменьшаем на 10 (11 → 1)
                    }
                }
            }
        },

        addCardForPlayer: (state) => {
            const card = state.cardsDeck.pop();
            if (card) {
                state.playersCards.push(card);
                state.amountPlayerPoints += card.value;

                // Аналогичная логика для игрока
                if (state.amountPlayerPoints > 21) {
                    const ace = state.playersCards.find(c => c.denomination === CardDenominations.ACE && c.value === 11);
                    if (ace) {
                        ace.value = 1;
                        state.amountPlayerPoints -= 10;
                    }
                }
            }
        },
        setGameStatus: (state, action: PayloadAction<GameStatusEnum>) => {
            state.gameStatus = action.payload
        },
        setWindowHeight: (state, action: PayloadAction<number>) => {
            state.windowHeight = action.payload
        },
        setWindowWidth: (state, action: PayloadAction<number>) => {
            state.windowWidth = action.payload
        },
        openCard: (state, action: PayloadAction<{ target: Roles.Player | Roles.Dealer; card: Card; }>
        ) => {
            const { target, card } = action.payload;

            const targetArray = target === Roles.Player ? state.playersCards : state.dealersCards;

            const cardIndex = targetArray.findIndex(
                (c) =>
                    c.suit === card.suit &&
                    c.denomination === card.denomination
            );

            if (cardIndex !== -1) {
                targetArray[cardIndex].isOpened = true;
            }
        },
        onTable: (state, action: PayloadAction<{ target: Roles.Player | Roles.Dealer; card: Card; }>
        ) => {
            const { target, card } = action.payload;

            const targetArray = target === Roles.Player ? state.playersCards : state.dealersCards;

            const cardIndex = targetArray.findIndex(
                (c) =>
                    c.suit === card.suit &&
                    c.denomination === card.denomination
            );

            if (cardIndex !== -1) {
                targetArray[cardIndex].onTable = true;
            }
        },
        refresh: (state) => {
            state.amountDealersPoints = 0;
            state.amountPlayerPoints = 0;
            state.cardsDeck = [];
            state.dealersCards = [];
            state.gameStatus = GameStatusEnum.cardDistribution
            state.playersCards = [];
        }
    },
});

export const {
    setCardsDeck,
    addCardsDeck,
    addCardForDealer,
    addCardForPlayer,
    setGameStatus,
    setWindowHeight,
    setWindowWidth,
    openCard,
    onTable,
    refresh
} = blackJackSlice.actions;

//Selectors
export const getGameStatus = (state: RootState): GameStatusEnum => state.blackJackSlice.gameStatus
export const getPlayerCards = (state: RootState): Card[] => state.blackJackSlice.playersCards
export const getDealerCards = (state: RootState): Card[] => state.blackJackSlice.dealersCards
export const getCardsDeck = (state: RootState): Card[] => state.blackJackSlice.cardsDeck
export const getWindowHeight = (state: RootState): number => state.blackJackSlice.windowHeight
export const getWindowWidth = (state: RootState): number => state.blackJackSlice.windowWidth
export const getAmountPlayerPoints = (state: RootState): number => state.blackJackSlice.amountPlayerPoints
export const getAmountDealerPoints = (state: RootState): number => state.blackJackSlice.amountDealersPoints

export default blackJackSlice.reducer;