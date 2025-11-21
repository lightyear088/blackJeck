import React, { useCallback } from "react";
import "./HomeScreen.css";
import { useDispatch, useSelector } from "react-redux";
import { GameStatusEnum } from "./slice/BlackJackSliceModel";
import { getWindowHeight, getWindowWidth, setGameStatus } from "./slice/BlackJackSlice";
import { useGame } from "./hooks/useGame";
import { useBlackJackPlay } from "./hooks/useBlackJackPlay";

const HomeScreen: React.FC = () => {

    const dispatch = useDispatch();
    const { processingDeckOfCards } = useGame();
    const { generateUniqueNumbers } = useBlackJackPlay();
    const windowHeight = useSelector(getWindowHeight);
    const windowWidth = useSelector(getWindowWidth);

    const startGame = useCallback(() => {

        const numbers = generateUniqueNumbers(52, 1, 52)
        processingDeckOfCards(numbers)
        dispatch(setGameStatus(GameStatusEnum.cardDistribution))

    }, [dispatch, generateUniqueNumbers, processingDeckOfCards])


    return (
        <div className="blackjack-wrapper">

            <div onClick={startGame} className="blackjack-background"></div>
            <img
                src="Logo.png"
                alt="Blackjack Logo"
                className="blackjack-logo"

            />

            <div className="blackjack-content">
                <button className="blackjack-button" style={{
                    width: windowWidth / 100 * 10,
                    height: windowHeight / 100 * 10,
                    fontSize: windowWidth / 40 + "px",
                    marginTop: windowWidth / 5
                }} onClick={startGame}>Play</button>
            </div>
        </div >
    );
};

export default HomeScreen;
