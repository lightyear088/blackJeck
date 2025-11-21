import { useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCardForDealer, addCardForPlayer, getCardsDeck, getDealerCards, setCardsDeck } from "../slice/BlackJackSlice";
import { Card, CardDenominations } from "../slice/BlackJackSliceModel";



export const useGame = () => {

    const dispatch = useDispatch();
    const cardsDeck = useSelector(getCardsDeck);
    const dealerCards = useSelector(getDealerCards);

    const getCardValue = useCallback((denomination: CardDenominations) => {
        if (denomination >= CardDenominations.TWO && denomination <= CardDenominations.TEN) {
            // Карты 2–10
            return denomination + 2;
        }
        if (
            denomination === CardDenominations.JACK ||
            denomination === CardDenominations.QUEEN ||
            denomination === CardDenominations.KING
        ) {
            // Фигуры (валет, дама, король)
            return 10;
        }
        if (denomination === CardDenominations.ACE) {
            // Туз
            return 11;
        }
        return 0;
    }, [])


    const processingDeckOfCards = useCallback((numbers: number[]) => {
        const newDeck: Card[] = numbers.map((num) => {
            const suit = num % 4;
            const denomination = (num - (num % 4)) % 13;
            return {
                suit,
                denomination,
                value: getCardValue(denomination),
                isOpened: false,
                onTable: false,
            };
        });
        dispatch(setCardsDeck(newDeck));

    },
        [dispatch, getCardValue]
    );

    const isTakeAnotherCard = useMemo(() => {
        let total = 0;
        let aces = 0;

        for (const card of dealerCards) {
            total += card.value;
            if (card.denomination === CardDenominations.ACE) {
                aces++;
            }
        }

        while (total > 21 && aces > 0) {
            total -= 10;
            aces--;
        }


        const hasAce = dealerCards.some(c => c.denomination === CardDenominations.ACE);
        const isSoft17 = total === 17 && hasAce;

        if (total <= 16) return true;
        if (isSoft17) return true;
        return false;
    }, [dealerCards])

    const playerTakeCard = useCallback(() => {
        if (cardsDeck.length > 0) {
            dispatch(addCardForPlayer());
        }
    }, [cardsDeck, dispatch]);


    const dealerTakeCard = useCallback(() => {
        if (cardsDeck.length > 0) {
            dispatch(addCardForDealer());
        }
        return dealerCards
    }, [cardsDeck.length, dealerCards, dispatch]);







    const firstDistributionCards = useCallback(async () => {
        playerTakeCard()
        playerTakeCard()
        dealerTakeCard()
        dealerTakeCard()
    }, [dealerTakeCard, playerTakeCard])






    return {
        firstDistributionCards, processingDeckOfCards, playerTakeCard, dealerTakeCard, isTakeAnotherCard
    };
};
