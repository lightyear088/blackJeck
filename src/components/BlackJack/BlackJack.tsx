import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCardsAction } from "./hooks/useCardsAction";
import "./BlackJack.css";
import { useDispatch, useSelector } from "react-redux";
import { getAmountDealerPoints, getAmountPlayerPoints, getCardsDeck, getDealerCards, getGameStatus, getPlayerCards, getWindowHeight, getWindowWidth, refresh, setGameStatus } from "./slice/BlackJackSlice";
import { useGame } from "./hooks/useGame";
import AnimatedCard from "./AnimatedCard";
import { Card, GameStatusEnum, Roles } from "./slice/BlackJackSliceModel";
import { openCard } from "./slice/BlackJackSlice";
import { useBlackJackPlay } from "./hooks/useBlackJackPlay";

const RATIOOFCARD = 322.89 / 222.12;

const BlackJack: React.FC = () => {
    const windowHeight = useSelector(getWindowHeight);
    const windowWidth = useSelector(getWindowWidth);
    const playerCards = useSelector(getPlayerCards);
    const dealerCards = useSelector(getDealerCards);
    const playerPoints = useSelector(getAmountPlayerPoints);
    const dealerPoints = useSelector(getAmountDealerPoints);
    const gameStatus = useSelector(getGameStatus);
    const cardsDeck = useSelector(getCardsDeck);
    const { firstDistributionCards } = useGame();


    const [isAnimation, setIsAnimation] = useState(false);

    const sizeAdjustmentCardWidth = useMemo(() => {
        return windowWidth / 100 * 10
    }, [windowWidth]);

    const sizeAdjustmentCardHeight = useMemo(() => {
        return RATIOOFCARD * sizeAdjustmentCardWidth
    }, [sizeAdjustmentCardWidth]);

    const dispatch = useDispatch();
    const { choiceSVGCard, ReverseSideCard } = useCardsAction(sizeAdjustmentCardWidth, sizeAdjustmentCardHeight);
    const { processingDeckOfCards, playerTakeCard, dealerTakeCard, isTakeAnotherCard } = useGame();
    const { generateUniqueNumbers } = useBlackJackPlay();

    const layInitialCards = useCallback(() => {
        if (playerCards.length == 0) {
            firstDistributionCards()
            dispatch(setGameStatus(GameStatusEnum.playersTurn))
        }

    }, [dispatch, firstDistributionCards, playerCards.length])


    const dealerPointsRef = useRef(dealerPoints);
    useEffect(() => { dealerPointsRef.current = dealerPoints; }, [dealerPoints]);

    // ref для функции isTakeAnotherCard result — будем обновлять её каждый раз, когда меняется то, от чего она зависит
    const isTakeAnotherCardRef = useRef<boolean>(false);
    useEffect(() => {
        // если isTakeAnotherCard — функция, вызываем её, иначе если это булев — используем напрямую
        try {
            isTakeAnotherCardRef.current = typeof isTakeAnotherCard === "function" ? isTakeAnotherCard : !!isTakeAnotherCard;
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (e) {
            isTakeAnotherCardRef.current = false;
        }
    }, [isTakeAnotherCard, dealerPoints, dealerCards]); // подставь зависимости, которые влияют на логику isTakeAnotherCard

    // helper: ждем пока dealerPoints изменится от prevValue (поллинг)
    const waitForDealerPointsChange = async (prevValue: number, timeoutMs = 3000) => {
        const start = Date.now();
        return new Promise<void>((resolve) => {
            const tick = () => {
                if (dealerPointsRef.current !== prevValue) {
                    resolve();
                    return;
                }
                if (Date.now() - start > timeoutMs) {
                    // таймаут — разрешаем, чтобы не зависнуть навсегда
                    resolve();
                    return;
                }
                setTimeout(tick, 60);
            };
            setTimeout(tick, 60);
        });
    };

    // основной эффект для хода дилера
    useEffect(() => {
        let cancelled = false;

        const dealerTurn = async () => {
            if (gameStatus !== GameStatusEnum.dealersTurn) return;

            // safety: ограничение итераций, чтобы не застрять в бесконечном цикле
            const MAX_ITER = 20;
            let iter = 0;

            // обновим реф перед стартом
            try {
                isTakeAnotherCardRef.current = typeof isTakeAnotherCard === "function" ? isTakeAnotherCard : !!isTakeAnotherCard;
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (e) {
                isTakeAnotherCardRef.current = false;
            }

            while (!cancelled && isTakeAnotherCardRef.current && iter < MAX_ITER) {
                iter += 1;
                setIsAnimation(true);

                // вызываем действие, которое добавляет карту дилеру
                // предполагается, что dealerTakeCard диспатчит изменения в стор
                await dealerTakeCard();

                // ждём, пока dealerPoints реально обновится в сторе (чтобы isTakeAnotherCard после этого корректно считался)
                const prev = dealerPointsRef.current;
                await waitForDealerPointsChange(prev, 2000);

                // после обновления гарантированно обновим ref isTakeAnotherCard
                try {
                    isTakeAnotherCardRef.current = typeof isTakeAnotherCard === "function" ? isTakeAnotherCard : !!isTakeAnotherCard;
                    // eslint-disable-next-line @typescript-eslint/no-unused-vars
                } catch (e) {
                    isTakeAnotherCardRef.current = false;
                }

                setIsAnimation(false);

                // даём небольшую паузу (визуальный эффект)
                await sleep(1000);
            }

            // если цикл закончился — переводим игру в результаты (или другой статус по логике)
            if (!cancelled) {
                dispatch(setGameStatus(GameStatusEnum.autopsy));
            }
        };

        dealerTurn();

        return () => { cancelled = true; };
    }, [
        gameStatus,
        dealerTakeCard,
        isTakeAnotherCard, // чтобы при изменении логики проверки эффект мог обновить ref
        dealerPoints, // для обновления dealerPointsRef через useEffect выше
        dealerCards,  // иногда логика проверки может зависеть и от карт
        dispatch
    ]);

    const deckOfCardsPos = useMemo(() => {
        return {
            x: (windowWidth - sizeAdjustmentCardWidth) / 100 * 88,
            y: (windowHeight - sizeAdjustmentCardHeight) / 2,
        };

    }, [sizeAdjustmentCardHeight, sizeAdjustmentCardWidth, windowHeight, windowWidth])

    const playerScore = useMemo(() => {
        return (<div className="Score" style={{
            position: "fixed",
            top: (windowHeight - sizeAdjustmentCardHeight) / 100 * 95 + sizeAdjustmentCardHeight / 4,
            left: windowWidth / 100 * 80,
            fontSize: sizeAdjustmentCardHeight / 2 + "px"
        }}>
            {playerPoints}
        </div>)
    }, [playerPoints, sizeAdjustmentCardHeight, windowHeight, windowWidth])


    const dealerScore = useMemo(() => {
        return (<div className="Score" style={{
            position: "fixed",
            top: windowHeight / 100 * 5 + sizeAdjustmentCardHeight / 4,
            left: windowWidth / 100 * 80,
            fontSize: sizeAdjustmentCardHeight / 2 + "px"
        }}>
            {gameStatus == GameStatusEnum.autopsy ? dealerPoints : "??"}
        </div>)
    }, [dealerPoints, gameStatus, sizeAdjustmentCardHeight, windowHeight, windowWidth])

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const openCardForRole = useCallback(async (role: Roles, card: Card) => {
        dispatch(openCard({ target: role, card }));
        setIsAnimation(false)
    },
        [dispatch]
    );

    const onTableCardForRole = useCallback(async (role: Roles, card: Card) => {
        dispatch(openCard({ target: role, card }));
        setIsAnimation(false)
    },
        [dispatch]
    );


    const dealersCards = useMemo(() => {
        return dealerCards.map((card, i) => {
            const target = {
                x: 50 + i * (windowWidth / 100 * 5 + sizeAdjustmentCardWidth),
                y: windowHeight / 100 * 5,
            };

            if (!card.isOpened) {
                // если карта закрыта — анимируем и показываем обратную сторону
                return (
                    <AnimatedCard
                        key={`dealer-${card.suit}-${card.denomination}`}
                        from={deckOfCardsPos}
                        to={target}
                        width={sizeAdjustmentCardWidth}
                        height={sizeAdjustmentCardHeight}
                        delay={0.25}
                        onAnimationEnd={() => onTableCardForRole(Roles.Dealer, card)}
                    >
                        <ReverseSideCard
                            width={sizeAdjustmentCardWidth}
                            height={sizeAdjustmentCardHeight}
                        />
                    </AnimatedCard>
                );
            }

            return (
                <svg
                    key={`dealer-${card.suit}-${card.denomination}`}
                    className="blackjack-card"
                    style={{
                        position: "absolute",
                        top: target.y,
                        left: target.x,
                    }}
                    width={sizeAdjustmentCardWidth}
                    height={sizeAdjustmentCardHeight}
                >
                    {gameStatus == GameStatusEnum.autopsy ? choiceSVGCard(card.suit, card.denomination) : <ReverseSideCard width={sizeAdjustmentCardWidth} height={sizeAdjustmentCardHeight}></ReverseSideCard>}

                </svg>
            );
        });
    }, [dealerCards, windowWidth, sizeAdjustmentCardWidth, windowHeight, sizeAdjustmentCardHeight, gameStatus, choiceSVGCard, ReverseSideCard, deckOfCardsPos, onTableCardForRole]);




    const playersCards = useMemo(() => {
        return playerCards.map((card, i) => {
            const target = {
                x: 50 + i * (windowWidth / 100 * 5 + sizeAdjustmentCardWidth),
                y: (windowHeight - sizeAdjustmentCardHeight) / 100 * 95,
            };

            if (!card.isOpened) {
                return (
                    <AnimatedCard
                        key={`player-${card.suit}-${card.denomination}`}
                        from={deckOfCardsPos}
                        to={target}
                        width={sizeAdjustmentCardWidth}
                        height={sizeAdjustmentCardHeight}
                        delay={0.25}
                        onAnimationEnd={() => openCardForRole(Roles.Player, card)}
                    >
                        <ReverseSideCard
                            width={sizeAdjustmentCardWidth}
                            height={sizeAdjustmentCardHeight}
                        />
                    </AnimatedCard>
                );
            }
            return (
                <svg
                    key={`player-${card.suit}-${card.denomination}`}
                    className="blackjack-card"
                    style={{
                        position: "absolute",
                        top: target.y,
                        left: target.x,
                    }}
                    width={sizeAdjustmentCardWidth}
                    height={sizeAdjustmentCardHeight}
                >
                    {choiceSVGCard(card.suit, card.denomination)}
                </svg>
            );
        });
    }, [playerCards, windowWidth, sizeAdjustmentCardWidth, windowHeight, sizeAdjustmentCardHeight, choiceSVGCard, deckOfCardsPos, ReverseSideCard, openCardForRole]);

    const deckOfCards = useMemo(() => {

        const length = Math.min(cardsDeck.length, 9);
        const deck = Array.from({ length }, (_, i) => i + 1);
        return (<div style={{
            top: + deck[deck.length - 1] * 2,
            left: - deck[deck.length - 1] * 2,
            position: "absolute"
        }}>
            {deck.map((num) => {
                return (
                    <svg
                        className="blackjack-card"
                        style={{
                            top: deckOfCardsPos.y - num * 2,
                            left: deckOfCardsPos.x + num * 2,
                        }}
                        width={sizeAdjustmentCardWidth}
                        height={sizeAdjustmentCardHeight}
                        onClick={layInitialCards}
                    >
                        < ReverseSideCard width={sizeAdjustmentCardWidth} height={sizeAdjustmentCardHeight} ></ReverseSideCard >
                    </svg>
                )
            })}
        </div>)


    }, [ReverseSideCard, cardsDeck.length, deckOfCardsPos.x, deckOfCardsPos.y, layInitialCards, sizeAdjustmentCardHeight, sizeAdjustmentCardWidth])

    const buttonHITAction = useCallback(() => {
        if (playerCards.length == 0) {
            return
        }
        playerTakeCard()
        setIsAnimation(true);
    }, [playerCards.length, playerTakeCard])

    const HitButton = useMemo(() => {
        return (<button className="Action-Button" style={{
            position: "fixed",
            top: deckOfCardsPos.y + sizeAdjustmentCardHeight / 4,
            left: windowWidth / 100 * 15,
            fontSize: sizeAdjustmentCardHeight / 2 + "px"
        }} onClick={buttonHITAction}>
            HIT
        </button>)


    }, [buttonHITAction, deckOfCardsPos.y, sizeAdjustmentCardHeight, windowWidth])




    const buttonStandAction = useCallback(() => {
        if (playerCards.length == 0) {
            return
        }
        dispatch(setGameStatus(GameStatusEnum.dealersTurn))
    }, [dispatch, playerCards.length])

    const StandButton = useMemo(() => {

        return (<button className="Action-Button" style={{
            position: "fixed",
            top: deckOfCardsPos.y + sizeAdjustmentCardHeight / 4,
            left: windowWidth / 100 * 50,
            fontSize: sizeAdjustmentCardHeight / 2 + "px"
        }} onClick={buttonStandAction}>
            STAND
        </button>)
    }, [buttonStandAction, deckOfCardsPos.y, sizeAdjustmentCardHeight, windowWidth])

    const resetGame = useCallback(() => {
        dispatch(refresh())
        const numbers = generateUniqueNumbers(52, 1, 52)
        processingDeckOfCards(numbers)

    }, [dispatch, generateUniqueNumbers, processingDeckOfCards])

    const GameResult = useMemo(() => {

        if (isAnimation) {
            return <></>
        }
        if (playerPoints == 21 || (playerCards.length == 2 && playerPoints == 22)) {

            return (
                <div className="Result-Container">
                    <img
                        src="Win.png"
                        alt="Blackjack Logo"
                        className="blackjack-Result"
                    />
                    <button onClick={resetGame}
                        className="Refresh-button"
                        style={{
                            fontSize: sizeAdjustmentCardHeight / 2 + "px"
                        }}
                    >
                        Play it again
                    </button>
                </div>
            );
        }


        if (playerPoints > 21) {
            return (
                <div className="Result-Container">
                    <img
                        src="Lose.png"
                        alt="Blackjack Logo"
                        className="blackjack-Result"
                    />
                    <button onClick={resetGame}
                        className="Refresh-button"
                        style={{
                            fontSize: sizeAdjustmentCardHeight / 2 + "px"
                        }}
                    >
                        Play it again
                    </button>
                </div>
            );
        }

        if (dealerPoints > 21) {
            return (
                <div className="Result-Container">
                    <img
                        src="Win.png"
                        alt="Blackjack Logo"
                        className="blackjack-Result"
                    />
                    <button onClick={resetGame}
                        className="Refresh-button"
                        style={{
                            fontSize: sizeAdjustmentCardHeight / 2 + "px"
                        }}
                    >
                        Play it again
                    </button>
                </div>
            );

        }

        if (gameStatus == GameStatusEnum.autopsy) {
            if (dealerPoints >= playerPoints) {
                return (
                    <div className="Result-Container">
                        <img
                            src="Lose.png"
                            alt="Blackjack Logo"
                            className="blackjack-Result"
                        />
                        <button onClick={resetGame}
                            className="Refresh-button"
                            style={{
                                fontSize: sizeAdjustmentCardHeight / 2 + "px"
                            }}
                        >
                            Play it again
                        </button>
                    </div>
                );
            }
            else {
                return (
                    <div className="Result-Container">
                        <img
                            src="Win.png"
                            alt="Blackjack Logo"
                            className="blackjack-Result"
                        />
                        <button onClick={resetGame}
                            className="Refresh-button"
                            style={{
                                fontSize: sizeAdjustmentCardHeight / 2 + "px"
                            }}
                        >
                            Play it again
                        </button>
                    </div>
                );
            }
        }

        return (<div></div>)
    }, [dealerPoints, gameStatus, isAnimation, playerCards.length, playerPoints, resetGame, sizeAdjustmentCardHeight])




    return (
        <div className="blackjack-background">
            {playerScore}
            {dealerScore}
            {playersCards}
            {dealersCards}
            {deckOfCards}
            {HitButton}
            {StandButton}
            {GameResult}
        </div>
    );
};

export default BlackJack;
