'use client';

import { useEffect, useState } from 'react';
import Frame from "@/components/Frame";
import ChatMessage from "@/components/ChatMessage";
import apiClient from '@/lib/apiClient';

interface Message {
    role: "me" | "ai",
    content: string,
    name: string
}

export default function FoodsPage() {

    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [currentMessage, setCurrentMessage] = useState<string>("");

    const changeLoading = (data: boolean) => {
        setIsLoading(data);
    }
    useEffect(() => {
        const fetchMessages = async () => {
            const response = await apiClient<Message[]>("GET", "chat-list", null, changeLoading);
            setMessages(response || []);
        }
        fetchMessages();
    }, []) // Run only on component mount

    const handleSendMessage = async () => {
        if (!currentMessage.trim()) return;

        const userMsgText = currentMessage;

        // 1. Clear the input immediately for responsive UI
        setCurrentMessage("");

        // 2. Post message to backend
        const response = await apiClient<{ "message": string }>("POST", "chat", {
            "message": userMsgText
        }, changeLoading);

        // 3. Fetch updated list to display the AI's response
        if (response) {
            const updated = await apiClient<Message[]>("GET", "chat-list", null, changeLoading);
            if (updated) {
                setMessages(updated);
            }
        }
    }

    const handleChangeMessage = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCurrentMessage(e.target.value)
    }

    return (
        <main className="w-full min-h-screen bg-[#f6eddf] flex justify-center items-center">
            <Frame onSendMessage={handleSendMessage} onChange={handleChangeMessage} value={currentMessage} isLoading={isLoading}>
                <div className="w-full flex flex-col gap-3">
                    {messages.map((msg, idx) => (
                        <ChatMessage
                            key={idx}
                            type={msg.role}
                            name={msg.name}
                            content={msg.content}
                        />
                    ))}
                </div>
            </Frame>
        </main>
    )
}