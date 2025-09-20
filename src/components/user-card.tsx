import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { type User } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

export function UserCard({ user }: { user: User }) {
  return (
    <Link href={`/users/${user.id}`}>
      <Card className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 group">
        <div className="aspect-square relative">
          <Image
            src={user.profilePicture}
            alt={user.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform group-hover:scale-105"
            data-ai-hint="person portrait"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-bold text-lg">{user.name}, {user.age}</h3>
          <p className="text-sm text-muted-foreground h-10">{user.bio}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {user.interests.slice(0, 2).map(interest => (
              <Badge key={interest} variant="secondary">{interest}</Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

UserCard.Skeleton = function UserCardSkeleton() {
    return (
        <Card className="overflow-hidden">
            <Skeleton className="aspect-square w-full" />
            <CardContent className="p-4 space-y-2">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <div className="flex flex-wrap gap-2 mt-2">
                    <Skeleton className="h-6 w-16 rounded-full" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                </div>
            </CardContent>
        </Card>
    )
}
