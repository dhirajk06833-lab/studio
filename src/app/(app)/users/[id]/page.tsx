'use client';

import { useParams, useRouter } from 'next/navigation';
import { type User, getUserById } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MessageCircle, ThumbsDown, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { IcebreakerGenerator } from '@/components/icebreaker-generator';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


export default function UserProfilePage() {
    const params = useParams();
    const router = useRouter();
    const { toast } = useToast();
    const [user, setUser] = useState<User | null>(null);
    const [isBlocked, setIsBlocked] = useState(false);

    useEffect(() => {
        const userId = params.id as string;
        if (userId === 'currentUser') {
            router.push('/profile');
            return;
        }
        const foundUser = getUserById(userId);
        if (!foundUser) {
            router.push('/dashboard');
        } else {
            setUser(foundUser);
        }
    }, [params.id, router]);

    const handleBlock = () => {
        setIsBlocked(true);
        toast({
            variant: "destructive",
            title: `Blocked ${user?.name}`,
            description: "You will no longer see or interact with this user.",
        })
        setTimeout(() => router.push('/dashboard'), 1000);
    };

    if (isBlocked) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <ThumbsDown className="w-16 h-16 text-destructive mb-4" />
                <h1 className="text-2xl font-bold">User Blocked</h1>
                <p className="text-muted-foreground">Redirecting you to the dashboard...</p>
            </div>
        )
    }

    if (!user) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
            <Card>
                <CardContent className="p-6 md:p-10">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                        <Avatar className="w-32 h-32 md:w-48 md:h-48 border-4 border-background ring-4 ring-primary">
                            <AvatarImage src={user.profilePicture} alt={user.name} />
                            <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 text-center md:text-left">
                            <h1 className="text-3xl md:text-4xl font-bold">{user.name}, {user.age}</h1>
                            <p className="text-muted-foreground mt-2">{user.bio}</p>

                            <div className="mt-6">
                                <h2 className="text-lg font-semibold mb-3">Interests</h2>
                                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                    {user.interests.map(interest => (
                                        <Badge key={interest} variant="secondary" className="text-sm py-1 px-3">{interest}</Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 pt-6 border-t">
                        <Button size="lg" className="md:col-span-1">
                            <MessageCircle className="mr-2 h-5 w-5" />
                            Send Message
                        </Button>
                        <IcebreakerGenerator targetUser={user} />
                        <Button size="lg" variant="destructive" className="md:col-span-1" onClick={handleBlock}>
                            <ThumbsDown className="mr-2 h-5 w-5" />
                            Block User
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
