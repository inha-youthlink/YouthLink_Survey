import { useEffect, useReducer, useRef } from 'react';
import { initialState, surveyReducer } from './lib/surveyReducer';
import StartScreen from './screens/StartScreen';
import QuestionScreen from './screens/QuestionScreen';
import ResultScreen from './screens/ResultScreen';

export default function App() {
  const [state, dispatch] = useReducer(surveyReducer, initialState);
  const screenRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);
  const index = state.step === 'question' ? state.index : -1;

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    window.scrollTo(0, 0);
    screenRef.current?.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  }, [state.step, index]);

  return (
    <div ref={screenRef} className="app">
      {state.step === 'start' && <StartScreen onStart={() => dispatch({ type: 'START' })} />}
      {state.step === 'question' && (
        <QuestionScreen
          key={state.index}
          index={state.index}
          answers={state.answers}
          onAnswer={(choice) => dispatch({ type: 'ANSWER', index: state.index, choice })}
          onBack={() => dispatch({ type: 'BACK' })}
        />
      )}
      {state.step === 'result' && (
        <ResultScreen result={state.result} onRestart={() => dispatch({ type: 'RESTART' })} />
      )}
    </div>
  );
}
