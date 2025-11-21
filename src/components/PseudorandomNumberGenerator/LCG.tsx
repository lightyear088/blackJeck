import React from "react";
import { useLCG } from "./hooks/useLCG";
import styles from "./LCG.module.css";

const LCG: React.FC = () => {
    const {
        next,
        generateMultiple,
        random,
        randomRange,
        history,
        mathematicalExpectation,
        mathematicalExpectationNormalized,
        mathematicalExpectationRange,
        calculatePeriodLength,
        periodLength,
        setPeriodLength,
        varianceNormalized,
        frequencyTest,
        frequencyTestHalves
    } = useLCG(12345);

    const onCalcClick = () => {
        const result = calculatePeriodLength();
        setPeriodLength(result);
    };

    const { lowerHalf, upperHalf } = frequencyTestHalves();
    const percent = frequencyTest(0.25, 0.75); // сколько % попало в [0.25, 0.75)
    const variance = varianceNormalized();

    const mathExpectationMathRandom = history.length > 0
        ? history.reduce((acc) => acc + Math.random(), 0) / history.length
        : 0;

    return (
        <div className={styles.container}>
            <div className={styles.buttons}>
                <button className={styles.button} onClick={next}>Сгенерировать новое</button>
                <button className={styles.button} onClick={() => generateMultiple(50)}>
                    Сгенерировать 50 чисел
                </button>
                <button className={styles.button} onClick={() => generateMultiple(100000)}>
                    Сгенерировать 100000 чисел
                </button>
            </div>

            <div className={styles.tableWrapper}>
                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Сырой результат</th>
                                <th>В диапазоне [0, 1)</th>
                                <th>В диапазоне [1, 54)</th>
                                <th>Math.random()</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((number, index) => (
                                <tr key={index}>
                                    <td>{number}</td>
                                    <td>{random(number).toFixed(6)}</td>
                                    <td>{Math.floor(randomRange(1, 54, number))}</td>
                                    <td>{Math.random().toFixed(6)}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td>{mathematicalExpectation.toFixed(2)}</td>
                                <td>{mathematicalExpectationNormalized.toFixed(6)}</td>
                                <td>{mathematicalExpectationRange(1, 54).toFixed(2)}</td>
                                <td>{mathExpectationMathRandom.toFixed(6)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>

            <div className={styles.footer}>
                <button className={styles.button} onClick={onCalcClick}>Рассчитать период</button>

                {periodLength !== null && (
                    <span><strong>Длина периода:</strong> {periodLength}</span>
                )}

                <span><strong>Дисперсия [0, 1]:</strong> {variance.toFixed(5)}</span>
                <span><strong>Частота [0, 0.5]:</strong> {(lowerHalf * 100).toFixed(2)}%</span>
                <span><strong>Частота [0.5, 1]:</strong> {(upperHalf * 100).toFixed(2)}%</span>
                <span><strong>Частота [0.25, 0.75]:</strong> {percent.toFixed(2)}%</span>
            </div>
        </div>
    );
};

export default LCG;
