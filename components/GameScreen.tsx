
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Category, Message, ScoreEntry } from '../types';
import { geminiService } from '../services/geminiService';
import { INITIAL_TIME, POINTS_CORRECT, HINT_COST, STREAK_BONUS, MAX_LEADERBOARD_ENTRIES } from '../constants';

interface GameScreenProps {
  category: Category;
  onEndGame: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ category, onEndGame }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState('');
    
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
    const [isGameOver, setIsGameOver] = useState(false);
    const [playerName, setPlayerName] = useState('');

    // Fix: Replaced NodeJS.Timeout with ReturnType<typeof setInterval> for browser compatibility.
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const addMessage = (text: string, sender: 'user' | 'bot' | 'system') => {
        setMessages(prev => [...prev, { id: Date.now().toString(), text, sender }]);
    };
    
    const startTimer = useCallback(() => {
        if(timerRef.current) clearInterval(timerRef.current);
        setTimeLeft(INITIAL_TIME);
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if(prev <= 1) {
                    if(timerRef.current) clearInterval(timerRef.current);
                    handleTimeUp();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    }, []);

    const fetchNewQuestion = useCallback(async () => {
        setIsLoading(true);
        addMessage(`Thinking of a ${category.name} question...`, 'system');
        const difficulty = score < 500 ? 'easy' : score < 1500 ? 'medium' : 'hard';
        const result = await geminiService.getNewQuestion(category.name, difficulty);
        setCurrentQuestion(result.question);
        addMessage(result.question, 'bot');
        setIsLoading(false);
        startTimer();
    }, [category.name, score, startTimer]);


    useEffect(() => {
        addMessage(`Let's begin! Category: ${category.name}.`, 'system');
        fetchNewQuestion();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [category.name]);


    const handleTimeUp = () => {
        addMessage(`Time's up! No points this round. Let's try another.`, 'system');
        setStreak(0);
        fetchNewQuestion();
    }
    
    const handleAnswerSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading) return;
        
        if (timerRef.current) clearInterval(timerRef.current);
        
        const answer = userInput;
        addMessage(answer, 'user');
        setUserInput('');
        setIsLoading(true);

        const result = await geminiService.validateAnswer(currentQuestion, answer);
        
        if(result.isCorrect) {
            const timeBonus = Math.floor(timeLeft * 2);
            const streakBonus = streak * STREAK_BONUS;
            const roundScore = POINTS_CORRECT + timeBonus + streakBonus;
            setScore(s => s + roundScore);
            setStreak(s => s + 1);
            addMessage(`Correct! ${result.explanation} (+${roundScore} pts)`, 'system');
        } else {
            setStreak(0);
            addMessage(`Not quite. ${result.explanation}`, 'system');
        }
        
        setTimeout(fetchNewQuestion, 2000);
    };

    const handleHint = async () => {
        if(score < HINT_COST) {
            addMessage("Not enough points for a hint!", 'system');
            return;
        }
        setScore(s => s - HINT_COST);
        setIsLoading(true);
        const hint = await geminiService.getHint(currentQuestion);
        addMessage(`Hint (-${HINT_COST} pts): ${hint}`, 'system');
        setIsLoading(false);
    }
    
    const handleEndGame = () => {
        if(timerRef.current) clearInterval(timerRef.current);
        setIsGameOver(true);
    };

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
                <div className="text-2xl font-mono font-bold p-2 rounded-lg bg-gray-100 dark:bg-gray-700">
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
                        disabled={isLoading}
                        className="flex-grow px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-l-lg bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <button type="submit" disabled={isLoading} className="bg-primary-600 text-white font-bold py-2 px-4 rounded-r-lg hover:bg-primary-700 disabled:bg-primary-300 transition">
                        Send
                    </button>
                </form>
                <div className="flex justify-between mt-2">
                    <button onClick={handleHint} disabled={isLoading || score < HINT_COST} className="text-sm text-yellow-600 hover:underline disabled:opacity-50">Get Hint (-{HINT_COST} pts)</button>
                    <button onClick={handleEndGame} disabled={isLoading} className="text-sm text-red-600 hover:underline disabled:opacity-50">End Game</button>
                </div>
            </div>
        </div>
    );
};

export default GameScreen;
