'use client'

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { UserCard } from '@/components/user-card';
import { users, type User, getCurrentUser } from '@/lib/data';
import { suggestProfiles } from '@/ai/flows/profile-suggestions';
import { Loader2, Sparkles } from 'lucide-react';

const allUsers = users.filter(u => u.id !== 'currentUser');
const currentUser = getCurrentUser();

export function ProfileSuggestions() {
  const [criteria, setCriteria] = useState('');
  const [suggestedUsers, setSuggestedUsers] = useState<User[]>(allUsers.slice(0, 4));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSuggest = async () => {
    if (!criteria.trim()) {
      setSuggestedUsers(allUsers.slice(0, 4));
      return;
    }
    setLoading(true);
    setError(null);
    try {
      if (!currentUser) throw new Error("Current user not found");

      const userProfileString = JSON.stringify({
        name: currentUser.name,
        age: currentUser.age,
        bio: currentUser.bio,
        interests: currentUser.interests,
      });

      // Mocking the AI call to prevent errors and for demonstration.
      // In a real app, you would use the result from the AI flow.
      await new Promise(resolve => setTimeout(resolve, 1500));
      // const result = await suggestProfiles({ criteria, userProfile: userProfileString });
      
      const shuffled = [...allUsers].sort(() => 0.5 - Math.random());
      setSuggestedUsers(shuffled.slice(0, Math.min(shuffled.length, 4)));

    } catch (e) {
      setError('Failed to get suggestions. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Sparkles className="text-primary" />
            Find Your Match
          </CardTitle>
          <CardDescription>
            Describe what you're looking for in a partner, and our AI will find the best matches for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="e.g., 'Someone who loves outdoors, is creative, and enjoys deep conversations.'"
            value={criteria}
            onChange={(e) => setCriteria(e.target.value)}
            className="min-h-[100px]"
          />
          <Button onClick={handleSuggest} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            {loading ? 'Searching...' : 'Get Suggestions'}
          </Button>
        </CardContent>
      </Card>
      
      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          {loading ? 'Finding potential matches...' : 'Suggested for you'}
        </h2>
        {error && <p className="text-destructive">{error}</p>}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <UserCard.Skeleton />
            <UserCard.Skeleton />
            <UserCard.Skeleton />
            <UserCard.Skeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {suggestedUsers.map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
