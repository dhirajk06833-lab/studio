import { MessageSquareDashed } from 'lucide-react';
import { ChatList } from '@/components/chat-list';

export default function ChatPlaceholderPage() {
    return (
        <>
            <div className="md:hidden h-full">
                <ChatList />
            </div>
            <div className="hidden md:flex flex-col items-center justify-center h-full text-center p-8 bg-background rounded-b-lg">
                <MessageSquareDashed className="h-16 w-16 text-muted-foreground mb-4" />
                <h2 className="text-2xl font-bold">Select a chat</h2>
                <p className="text-muted-foreground">Choose one of your existing conversations to start chatting.</p>
            </div>
        </>
    )
}
