'use client';
import { getChatsForUser, getCurrentUser, getUserById, type User } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export function ChatList() {
    const pathname = usePathname();
    const currentUser = getCurrentUser();
    if (!currentUser) return null;

    const chats = getChatsForUser(currentUser.id);

    return (
        <Card className="h-full flex flex-col shadow-md">
            <CardHeader>
                <CardTitle>Chats</CardTitle>
                <div className="relative mt-2">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search chats..." className="pl-8" />
                </div>
            </CardHeader>
            <CardContent className="p-2 flex-1 overflow-y-auto">
                <nav className="flex flex-col gap-1">
                    {chats.map(chat => {
                        const otherUserId = chat.participantIds.find(id => id !== currentUser.id);
                        if (!otherUserId) return null;
                        const otherUser = getUserById(otherUserId);
                        if (!otherUser) return null;

                        const lastMessage = chat.messages[chat.messages.length - 1];

                        return (
                            <Link key={chat.id} href={`/chat/${chat.id}`} className="rounded-lg focus:outline-none focus:ring-2 focus:ring-ring">
                                <div className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:bg-accent hover:text-accent-foreground",
                                    pathname === `/chat/${chat.id}` && "bg-accent text-accent-foreground"
                                )}>
                                    <Avatar className="h-10 w-10">
                                        <AvatarImage src={otherUser.profilePicture} alt={otherUser.name} />
                                        <AvatarFallback>{otherUser.name.slice(0, 2)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 truncate">
                                        <p className="font-semibold text-foreground">{otherUser.name}</p>
                                        <p className="text-sm truncate">{lastMessage.text}</p>
                                    </div>
                                    <span className="text-xs">{lastMessage.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                            </Link>
                        )
                    })}
                </nav>
            </CardContent>
        </Card>
    );
}
