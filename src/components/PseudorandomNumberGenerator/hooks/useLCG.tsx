import { useState, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNumberHistory, getNumberHistory } from "../slice/RNGMachineslice";


export const useLCG = (
    seed: number = Date.now(),
    a: number = 1664525,
    c: number = 1013904223,
    m: number = 2 ** 26
) => {
    const [state, setState] = useState(seed >>> 0); // uint32
    const [periodLength, setPeriodLength] = useState(0);
    const dispatch = useDispatch();
    const history = useSelector(getNumberHistory);

    const next = useCallback(() => {
        const newValue = (a * state + c) % m;
        setState(newValue)
        dispatch(addNumberHistory(newValue));

    }, [a, c, dispatch, m, state]);

    const generateMultiple = useCallback((count: number) => {
        const newValues: number[] = [];
        let newState = state
        for (let i = 0; i < count; i++) {
            const newValue = (a * newState + c) % m;
            newState = newValue
            newValues.push(newValue);
        }
        setState(newState)
        newValues.forEach(v => dispatch(addNumberHistory(v)));

    }, [a, state, c, m, dispatch]);

    /** Возвращает текущее значение в диапазоне [0, 1) */
    const random = useCallback((value: number) => {
        const numberRange = value / m
        return numberRange
    }, [m]);

    /** Возвращает случайное число в диапазоне [min, max) */
    const randomRange = useCallback((min: number, max: number, value: number) => min + random(value) * (max - min),
        [random]
    );

    const mathematicalExpectation = useMemo(() => {
        if (history.length == 0) {
            return 0
        }
        const sum = history.reduce((acc, num) => acc + num, 0);
        return sum / history.length
    }, [history])

    const mathematicalExpectationNormalized = useMemo(() => {
        if (history.length === 0) return 0;
        const sum = history.reduce((acc, num) => acc + random(num), 0);
        return sum / history.length;
    }, [history, random]);

    const mathematicalExpectationRange = useCallback((min: number, max: number) => {
        if (history.length === 0) return 0;
        const sum = history.reduce((acc, num) => acc + Math.floor(randomRange(min, max, num)), 0);
        return sum / history.length;
    }, [history, randomRange]);

    const calculatePeriodLength = useCallback(() => {
        let current = state;
        let count = 0;
        do {
            current = (a * current + c) % m;
            count++;
        } while (current !== state);
        return count; // <--- ВОЗВРАЩАЕМ, НЕ setState!
    }, [state, a, c, m]);

    const varianceNormalized = useCallback(() => {
        if (history.length === 0) return 0;

        // 1. Среднее по нормализованным значениям
        const mean = mathematicalExpectationNormalized

        // 2. Сумма квадратов отклонений
        const sumSquares = history.reduce((acc, num) => {
            const x = random(num);
            return acc + (x - mean) ** 2;
        }, 0);

        // 3. Дисперсия
        return sumSquares / history.length;
    }, [history, mathematicalExpectationNormalized, random]);

    const frequencyTest = useCallback((min: number, max: number) => {
        if (history.length === 0) return 0;
        let count = 0;
        for (const num of history) {
            const normalized = random(num);
            if (normalized >= min && normalized < max) {
                count++;
            }
        }
        return (count / history.length) * 100; // в процентах
    }, [history, random]);

    const frequencyTestHalves = useCallback(() => {
        if (history.length === 0) return { lowerHalf: 0, upperHalf: 0 };

        let lowerCount = 0;
        let upperCount = 0;

        for (const num of history) {
            const normalized = random(num); // значение в [0,1)
            if (normalized < 0.5) lowerCount++;
            else upperCount++;
        }

        const total = history.length;
        return {
            lowerHalf: lowerCount / total,  // вероятность попадания в [0,0.5)
            upperHalf: upperCount / total   // вероятность попадания в [0.5,1)
        };
    }, [history, random]);

    return { value: state, next, generateMultiple, random, randomRange, history, mathematicalExpectation, calculatePeriodLength, periodLength, setPeriodLength, mathematicalExpectationNormalized, mathematicalExpectationRange, varianceNormalized, frequencyTest, frequencyTestHalves };
}
