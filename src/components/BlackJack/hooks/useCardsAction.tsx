// import { ReactComponent as Logo } from "../assets/cards/10_of_clubs.svg";
import { useCallback } from "react";
import TwoOfClubs from "../assets/cards/2_of_clubs.svg?react";
import ThreeOfClubs from "../assets/cards/3_of_clubs.svg?react";
import FourOfClubs from "../assets/cards/4_of_clubs.svg?react";
import FiveOfClubs from "../assets/cards/5_of_clubs.svg?react";
import SixOfClubs from "../assets/cards/6_of_clubs.svg?react";
import SevenOfClubs from "../assets/cards/7_of_clubs.svg?react";
import EightOfClubs from "../assets/cards/8_of_clubs.svg?react";
import NineOfClubs from "../assets/cards/9_of_clubs.svg?react";
import TenOfClubs from "../assets/cards/10_of_clubs.svg?react";
import JackOfClubs from "../assets/cards/jack_of_clubs.svg?react";
import QueenOfClubs from "../assets/cards/queen_of_clubs.svg?react";
import KingOfClubs from "../assets/cards/king_of_clubs.svg?react";
import AceOfClubs from "../assets/cards/ace_of_clubs.svg?react";

// Diamonds (бубны)
import TwoOfDiamonds from "../assets/cards/2_of_diamonds.svg?react";
import ThreeOfDiamonds from "../assets/cards/3_of_diamonds.svg?react";
import FourOfDiamonds from "../assets/cards/4_of_diamonds.svg?react";
import FiveOfDiamonds from "../assets/cards/5_of_diamonds.svg?react";
import SixOfDiamonds from "../assets/cards/6_of_diamonds.svg?react";
import SevenOfDiamonds from "../assets/cards/7_of_diamonds.svg?react";
import EightOfDiamonds from "../assets/cards/8_of_diamonds.svg?react";
import NineOfDiamonds from "../assets/cards/9_of_diamonds.svg?react";
import TenOfDiamonds from "../assets/cards/10_of_diamonds.svg?react";
import JackOfDiamonds from "../assets/cards/jack_of_diamonds.svg?react";
import QueenOfDiamonds from "../assets/cards/queen_of_diamonds.svg?react";
import KingOfDiamonds from "../assets/cards/king_of_diamonds.svg?react";
import AceOfDiamonds from "../assets/cards/ace_of_diamonds.svg?react";

// Hearts (червы)
import TwoOfHearts from "../assets/cards/2_of_hearts.svg?react";
import ThreeOfHearts from "../assets/cards/3_of_hearts.svg?react";
import FourOfHearts from "../assets/cards/4_of_hearts.svg?react";
import FiveOfHearts from "../assets/cards/5_of_hearts.svg?react";
import SixOfHearts from "../assets/cards/6_of_hearts.svg?react";
import SevenOfHearts from "../assets/cards/7_of_hearts.svg?react";
import EightOfHearts from "../assets/cards/8_of_hearts.svg?react";
import NineOfHearts from "../assets/cards/9_of_hearts.svg?react";
import TenOfHearts from "../assets/cards/10_of_hearts.svg?react";
import JackOfHearts from "../assets/cards/jack_of_hearts.svg?react";
import QueenOfHearts from "../assets/cards/queen_of_hearts.svg?react";
import KingOfHearts from "../assets/cards/king_of_hearts.svg?react";
import AceOfHearts from "../assets/cards/ace_of_hearts.svg?react";

// Spades (пики)
import TwoOfSpades from "../assets/cards/2_of_spades.svg?react";
import ThreeOfSpades from "../assets/cards/3_of_spades.svg?react";
import FourOfSpades from "../assets/cards/4_of_spades.svg?react";
import FiveOfSpades from "../assets/cards/5_of_spades.svg?react";
import SixOfSpades from "../assets/cards/6_of_spades.svg?react";
import SevenOfSpades from "../assets/cards/7_of_spades.svg?react";
import EightOfSpades from "../assets/cards/8_of_spades.svg?react";
import NineOfSpades from "../assets/cards/9_of_spades.svg?react";
import TenOfSpades from "../assets/cards/10_of_spades.svg?react";
import JackOfSpades from "../assets/cards/jack_of_spades.svg?react";
import QueenOfSpades from "../assets/cards/queen_of_spades.svg?react";
import KingOfSpades from "../assets/cards/king_of_spades.svg?react";
import AceOfSpades from "../assets/cards/ace_of_spades.svg?react";
import React from "react";
import "../BlackJack.css";
import { CardDenominations, SuitsEnum } from "../slice/BlackJackSliceModel";

import ReverseSideCard from "../assets/cards/back.svg?react";

const cardsMap = {
    [SuitsEnum.Clubs]: [
        TwoOfClubs,
        ThreeOfClubs,
        FourOfClubs,
        FiveOfClubs,
        SixOfClubs,
        SevenOfClubs,
        EightOfClubs,
        NineOfClubs,
        TenOfClubs,
        JackOfClubs,
        QueenOfClubs,
        KingOfClubs,
        AceOfClubs,
    ],
    [SuitsEnum.Diamonds]: [
        TwoOfDiamonds,
        ThreeOfDiamonds,
        FourOfDiamonds,
        FiveOfDiamonds,
        SixOfDiamonds,
        SevenOfDiamonds,
        EightOfDiamonds,
        NineOfDiamonds,
        TenOfDiamonds,
        JackOfDiamonds,
        QueenOfDiamonds,
        KingOfDiamonds,
        AceOfDiamonds,
    ],
    [SuitsEnum.Hearts]: [
        TwoOfHearts,
        ThreeOfHearts,
        FourOfHearts,
        FiveOfHearts,
        SixOfHearts,
        SevenOfHearts,
        EightOfHearts,
        NineOfHearts,
        TenOfHearts,
        JackOfHearts,
        QueenOfHearts,
        KingOfHearts,
        AceOfHearts,
    ],
    [SuitsEnum.Spades]: [
        TwoOfSpades,
        ThreeOfSpades,
        FourOfSpades,
        FiveOfSpades,
        SixOfSpades,
        SevenOfSpades,
        EightOfSpades,
        NineOfSpades,
        TenOfSpades,
        JackOfSpades,
        QueenOfSpades,
        KingOfSpades,
        AceOfSpades,
    ],
} as const;


export const useCardsAction = (sizeAdjustmentCardWidth: number, sizeAdjustmentCardHeight: number) => {
    const choiceSVGCard = useCallback(
        (suit: SuitsEnum, denomination: CardDenominations) => {
            const CardComponent = cardsMap[suit][denomination];
            return (
                <CardComponent
                    width={sizeAdjustmentCardWidth}
                    height={sizeAdjustmentCardHeight}
                />
            );
        },
        [sizeAdjustmentCardHeight, sizeAdjustmentCardWidth]
    );




    return {
        choiceSVGCard, ReverseSideCard
    };
};