import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Category, Message, ScoreEntry, Question } from '../types';
import { geminiService } from '../services/geminiService';
import { allQuestions } from '../questions';
import { INITIAL_TIME, POINTS_CORRECT, HINT_COST, STREAK_BONUS, MAX_LEADERBOARD_ENTRIES, DAILY_CHALLENGE_LENGTH } from '../constants';

interface GameScreenProps {
  category: Category;
  onEndGame: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ category, onEndGame }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const [questionQueue, setQuestionQueue] = useState<Question[]>([]);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);

    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
    const [isGameOver, setIsGameOver] = useState(false);
    const [playerName, setPlayerName] = useState('');

    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const addMessage = (text: string, sender: 'user' | 'bot' | 'system') => {
        setMessages(prev => [...prev, { id: Date.now().toString() + Math.random(), text, sender }]);
    };
    
     const handleEndGame = useCallback(() => {
        if(timerRef.current) clearInterval(timerRef.current);
        setIsGameOver(true);
    }, []);

    const startTimer = useCallback(() => {
        if(timerRef.current) clearInterval(timerRef.current);
        setTimeLeft(INITIAL_TIME);
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if(prev <= 1) {
                    if(timerRef.current) clearInterval(timerRef.current);
                    addMessage(`Time's up! The correct answer was "${currentQuestion?.answer}".`, 'system');
                    setStreak(0);
                    // Automatically load the next question after a delay
                    setTimeout(() => loadNextQuestion(), 2000);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    }, [currentQuestion]);

    const loadNextQuestion = useCallback(() => {
        const nextIndex = questionIndex + 1;
        if (nextIndex < questionQueue.length) {
            setQuestionIndex(nextIndex);
            const nextQuestion = questionQueue[nextIndex];
            setCurrentQuestion(nextQuestion);
            addMessage(nextQuestion.question, 'bot');
            setIsLoading(false);
            startTimer();
        } else {
            addMessage('You have answered all the questions! Well done.', 'system');
            handleEndGame();
        }
    }, [questionIndex, questionQueue, handleEndGame, startTimer]);


    useEffect(() => {
        addMessage(`Let's begin! Category: ${category.name}.`, 'system');
        
        const getShuffledQuestions = () => {
            if (category.id === 'daily_challenge') {
                const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
                // FIX: Corrected typo from DAILY_CHallenge_LENGTH to DAILY_CHALLENGE_LENGTH
                return shuffled.slice(0, DAILY_CHALLENGE_LENGTH);
            }
            const categoryQuestions = allQuestions.filter(q => q.category === category.id);
            return [...categoryQuestions].sort(() => 0.5 - Math.random());
        };
        
        const initialQuestions = getShuffledQuestions();
        setQuestionQueue(initialQuestions);

        if (initialQuestions.length > 0) {
            setQuestionIndex(0);
            setCurrentQuestion(initialQuestions[0]);
            addMessage(initialQuestions[0].question, 'bot');
            startTimer();
        } else {
            addMessage(`Whoops! I couldn't find any questions for ${category.name}. Please go back and select another category.`, 'system');
            setIsLoading(true); // Disable input
        }
        
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [category]);
    
    const handleAnswerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading || !currentQuestion) return;
        
        if (timerRef.current) clearInterval(timerRef.current);
        
        const answer = userInput;
        addMessage(answer, 'user');
        setUserInput('');
        setIsLoading(true);

        const isCorrect = answer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();
        
        if(isCorrect) {
            const timeBonus = Math.floor(timeLeft * 2);
            const streakBonus = streak * STREAK_BONUS;
            const roundScore = POINTS_CORRECT + timeBonus + streakBonus;
            setScore(s => s + roundScore);
            setStreak(s => s + 1);
            addMessage(`Correct! ${currentQuestion.explanation} (+${roundScore} pts)`, 'system');
        } else {
            setStreak(0);
            addMessage(`Not quite. The answer is "${currentQuestion.answer}". ${currentQuestion.explanation}`, 'system');
        }
        
        setTimeout(loadNextQuestion, 2000);
    };

    const handleHint = async () => {
        if(score < HINT_COST) {
            addMessage("Not enough points for a hint!", 'system');
            return;
        }
        if (!currentQuestion) return;

        setScore(s => s - HINT_COST);
        setIsLoading(true);
        const hint = await geminiService.getHint(currentQuestion.question);
        addMessage(`Hint (-${HINT_COST} pts): ${hint}`, 'system');
        setIsLoading(false);
    }
    
    const saveScore = (e: React.FormEvent) => {
        e.preventDefault();
        if(!playerName.trim()) return;

        const newScore: ScoreEntry = {
            name: playerName,
            score,
            date: new Date().toISOString(),
            category: category.name,
        };
        
        const highScores: ScoreEntry[] = JSON.parse(localStorage.getItem('mindSprintLeaderboard') || '[]');
        highScores.push(newScore);
        highScores.sort((a,b) => b.score - a.score);
        localStorage.setItem('mindSprintLeaderboard', JSON.stringify(highScores.slice(0, MAX_LEADERBOARD_ENTRIES)));

        onEndGame();
    }

    if(isGameOver) {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 max-w-md mx-auto text-center">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Game Over!</h2>
                <p className="text-xl mt-2 text-gray-600 dark:text-gray-400">Final Score: <span className="font-bold text-primary-500">{score}</span></p>
                 <form onSubmit={saveScore} className="mt-6">
                    <input 
                        type="text"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        placeholder="Enter your name for the leaderboard"
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <button type="submit" className="w-full mt-4 bg-primary-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-700 transition">
                        Save & Exit
                    </button>
                </form>
                 <button onClick={onEndGame} className="mt-2 text-sm text-gray-500 hover:underline">
                    Skip
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-[80vh] max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-2xl">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <div>
                    <div className="text-lg font-bold text-primary-500">Score: {score}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Streak: {streak} 🔥</div>
                </div>
                <div className={`text-2xl font-mono font-bold p-2 rounded-lg bg-gray-100 dark:bg-gray-700 ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : ''}`}>
                    {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}
                </div>
            </div>
            
            <div className="flex-grow p-4 overflow-y-auto">
                <div className="space-y-4">
                {messages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md p-3 rounded-lg ${
                            msg.sender === 'user' ? 'bg-primary-500 text-white' : 
                            msg.sender === 'bot' ? 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200' :
                            'bg-transparent text-gray-500 dark:text-gray-400 italic text-sm w-full text-center'
                        }`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                </div>
                {isLoading && <div className="text-center p-4 text-gray-500">...</div>}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <form onSubmit={handleAnswerSubmit} className="flex gap-2">
                    <input 
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder="Type your answer..."
                        disabled={isLoading || !currentQuestion}
                        className="flex-grow px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-l-lg bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <button type="submit" disabled={isLoading || !currentQuestion} className="bg-primary-600 text-white font-bold py-2 px-4 rounded-r-lg hover:bg-primary-700 disabled:bg-primary-300 transition">
                        Send
                    </button>
                </form>
                <div className="flex justify-between mt-2">
                    <button onClick={handleHint} disabled={isLoading || score < HINT_COST || !currentQuestion} className="text-sm text-yellow-600 hover:underline disabled:opacity-50">Get Hint (-{HINT_COST} pts)</button>
                    <button onClick={() => handleEndGame()} disabled={isLoading} className="text-sm text-red-600 hover:underline disabled:opacity-50">End Game</button>
                </div>
            </div>
        </div>
    );
};

export default GameScreen;