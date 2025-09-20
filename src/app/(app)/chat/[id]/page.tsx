'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState, useRef, FormEvent } from 'react';
import { getChatById, type Chat, getUserById, getCurrentUser, type Message } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ChatPage() {
    const params = useParams();
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const currentUser = getCurrentUser();
    const viewportRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const chatId = params.id as string;
        const foundChat = getChatById(chatId);
        setChat(foundChat || null);
        if (foundChat) {
            setMessages(foundChat.messages);
        }
    }, [params.id]);
    
    useEffect(() => {
        if (viewportRef.current) {
            viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
        }
    }, [messages]);
    
    const handleSendMessage = (e: FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !currentUser) return;

        const message: Message = {
            id: `msg${Date.now()}`,
            senderId: currentUser.id,
            text: newMessage.trim(),
            timestamp: new Date(),
        };

        setMessages(prevMessages => [...prevMessages, message]);
        setNewMessage('');
    }

    if (!chat || !currentUser) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }
    
    const otherUserId = chat.participantIds.find(id => id !== currentUser.id);
    const otherUser = otherUserId ? getUserById(otherUserId) : null;

    return (
        <div className="flex flex-col h-full">
            <header className="flex items-center gap-4 border-b p-4 flex-shrink-0">
                 <Link href="/chat" className="md:hidden">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-6 w-6" />
                    </Button>
                </Link>
                {otherUser && (
                    <>
                        <Avatar>
                            <AvatarImage src={otherUser.profilePicture} alt={otherUser.name} />
                            <AvatarFallback>{otherUser.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <h2 className="text-lg font-semibold">{otherUser.name}</h2>
                    </>
                )}
            </header>
            <ScrollArea className="flex-1" viewportRef={viewportRef}>
                <div className="space-y-4 p-4">
                    {messages.map(message => {
                        const isCurrentUser = message.senderId === currentUser.id;
                        return (
                            <div key={message.id} className={cn("flex items-end gap-2", isCurrentUser ? "justify-end" : "justify-start")}>
                                <div className={cn(
                                    "max-w-xs lg:max-w-md rounded-xl p-3 px-4 text-sm shadow-sm",
                                    isCurrentUser ? "bg-primary text-primary-foreground rounded-br-none" : "bg-secondary text-secondary-foreground rounded-bl-none"
                                )}>
                                    <p>{message.text}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </ScrollArea>
            <footer className="border-t p-4 flex-shrink-0">
                <form className="flex items-center gap-2" onSubmit={handleSendMessage}>
                    <Input 
                        placeholder="Type a message..." 
                        className="flex-1" 
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                    />
                    <Button type="submit" size="icon">
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </form>
            </footer>
        </div>
    );
}
