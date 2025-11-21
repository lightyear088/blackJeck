

export interface BlackJackModelState {
    cardsDeck: Card[]
    playersCards: Card[]
    dealersCards: Card[]
    gameStatus: GameStatusEnum
    windowWidth: number
    windowHeight: number
    amountPlayerPoints: number
    amountDealersPoints: number
}

export enum GameStatusEnum {
    cardDistribution,
    playersTurn,
    dealersTurn,
    startScreen,
    autopsy
}

export enum CardDenominations {
    TWO = 0,
    THREE = 1,
    FOUR = 2,
    FIVE = 3,
    SIX = 4,
    SEVEN = 5,
    EIGHT = 6,
    NINE = 7,
    TEN = 8,
    JACK = 9,
    QUEEN = 10,
    KING = 11,
    ACE = 12,
}

export enum SuitsEnum {
    Spades = 0,
    Hearts,
    Clubs,
    Diamonds,
}

export enum Roles {
    Dealer,
    Player
}

export type Card = {
    suit: SuitsEnum,
    denomination: CardDenominations,
    value: number,
    isOpened: boolean,
    onTable: boolean
}

export const initialState: BlackJackModelState = {
    cardsDeck: [],
    dealersCards: [],
    playersCards: [],
    gameStatus: GameStatusEnum.startScreen,
    windowHeight: 0,
    windowWidth: 0,
    amountPlayerPoints: 0,
    amountDealersPoints: 0

};

