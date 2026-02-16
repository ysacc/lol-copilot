import { create } from 'zustand';
import type { IChatResponse } from '../types/index';

interface Message {
    role: 'user' | 'bot';
    text: string;
    response?: IChatResponse;
}

interface ChatStore {
    messages: Message[];
    addMessage: (text: string, response?: IChatResponse) => void;
    isLoading: boolean;
    setLoading: (loading: boolean) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
    messages: [],
    isLoading: false,
    addMessage: (text, response) =>
        set((state) => ({
            messages: [...state.messages, { role: response ? 'bot' : 'user', text, response }],
        })),
    setLoading: (loading) => set({ isLoading: loading }),
}));
