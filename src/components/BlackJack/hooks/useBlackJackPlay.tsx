import { useCallback, useState } from "react";

export const useBlackJackPlay = (
    seed: number = Date.now(),
    a: number = 1664525,
    c: number = 1013904223,
    m: number = 2 ** 32
) => {
    const [state, setState] = useState(seed >>> 0); // uint32

    // Генерация следующего псевдослучайного числа
    const next = useCallback(() => {
        const newValue = (a * state + c) % m;
        setState(newValue);
        return newValue;
    }, [a, c, m, state]);

    // Генерация нескольких значений подряд
    const generateMultiple = useCallback(
        (count: number) => {
            const newValues: number[] = [];
            let newState = state;
            for (let i = 0; i < count; i++) {
                const newValue = (a * newState + c) % m;
                newState = newValue;
                newValues.push(newValue);
            }
            setState(newState);
            return newValues;
        },
        [a, c, m, state]
    );

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const nextR = useCallback(
        (value: number) => {
            return (a * value + c) % m;
        },
        [a, c, m]
    );

    const random = useCallback(
        (value: number) => value / m,
        [m]
    );

    const randomRange = useCallback(
        (min: number, max: number, value: number) =>
            Math.floor(min + random(value) * (max - min + 1)),
        [random]
    );


    const generateUniqueNumbers = useCallback(
        (count: number, min: number, max: number) => {
            if (count > max - min + 1) {
                throw new Error("Невозможно сгенерировать столько уникальных чисел в указанном диапазоне");
            }

            const numbers = new Set<number>();
            let newState = state;

            while (numbers.size < count) {
                newState = (a * newState + c) % m;
                const num = Math.floor(min + (newState / m) * (max - min + 1));
                numbers.add(num);
            }

            setState(newState);
            return Array.from(numbers);
        },
        [a, c, m, state]
    );

    return {
        next,
        generateMultiple,
        random,
        randomRange,
        generateUniqueNumbers,
    };
};
