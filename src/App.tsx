import React, { useEffect } from 'react'
import './App.css'
import BlackJack from './components/BlackJack/BlackJack'
import HomeScreen from './components/BlackJack/HomeScreen'
import { useDispatch, useSelector } from 'react-redux'
import { getGameStatus, setWindowHeight, setWindowWidth } from './components/BlackJack/slice/BlackJackSlice'
import { GameStatusEnum } from './components/BlackJack/slice/BlackJackSliceModel'
import LCG from './components/PseudorandomNumberGenerator/LCG'
// import LCG from './components/PseudorandomNumberGenerator/LCG'


const App = () => {

  const dispatch = useDispatch();
  const status = useSelector(getGameStatus);

  useEffect(() => {
    // Функция обновления состояния
    const handleResize = () => {
      dispatch(setWindowHeight(window.innerHeight))
      dispatch(setWindowWidth(window.innerWidth))
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    // Очищаем подписку при размонтировании
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  // {status == GameStatusEnum.startScreen ? <HomeScreen></HomeScreen> : <BlackJack></BlackJack>}
  return (
    <div>
      <LCG></LCG>
      {/* {status == GameStatusEnum.startScreen ? <HomeScreen></HomeScreen> : <BlackJack></BlackJack>} */}
    </div>
  )
}

export default App
