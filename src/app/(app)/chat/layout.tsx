import { ChatList } from '@/components/chat-list';
import { Card } from '@/components/ui/card';

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-0 md:p-4 h-full md:h-[calc(100vh-2rem)]">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 h-full">
            <div className="col-span-1 hidden md:block">
                <ChatList />
            </div>
            <div className="col-span-1 md:col-span-2 lg:col-span-3 h-full">
                <Card className="h-full flex flex-col shadow-md rounded-none md:rounded-lg">
                    {children}
                </Card>
            </div>
        </div>
    </div>
  );
}
