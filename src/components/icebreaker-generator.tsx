'use client'

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sparkles, Loader2, Copy } from 'lucide-react';
import { type User, getCurrentUser } from '@/lib/data';
import { generateIcebreakerMessage } from '@/ai/flows/automated-icebreaker';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';

export function IcebreakerGenerator({ targetUser }: { targetUser: User }) {
  const [isOpen, setIsOpen] = useState(false);
  const [icebreaker, setIcebreaker] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const currentUser = getCurrentUser();

  const handleGenerate = async () => {
    if (!currentUser) {
        toast({ variant: 'destructive', title: 'Error', description: 'You must be logged in.' });
        return;
    }

    setLoading(true);
    setIcebreaker('');
    try {
      const userProfile = JSON.stringify({ name: currentUser.name, interests: currentUser.interests });
      const targetUserProfile = JSON.stringify({ name: targetUser.name, interests: targetUser.interests, bio: targetUser.bio });
      
      const result = await generateIcebreakerMessage({ userProfile, targetUserProfile });
      
      setIcebreaker(result.icebreakerMessage);
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not generate an icebreaker. Please try again.',
      });
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(icebreaker);
    toast({ title: 'Copied to clipboard!' });
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" variant="outline" className="md:col-span-1">
          <Sparkles className="mr-2 h-5 w-5" />
          AI Icebreaker
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>AI Icebreaker Generator</DialogTitle>
          <DialogDescription>
            Let AI craft the perfect opening line for you to send to {targetUser.name}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <Button onClick={handleGenerate} disabled={loading} className="w-full">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {loading ? 'Generating...' : 'Generate New Message'}
            </Button>

            {(loading || icebreaker) && (
                 <div className="relative">
                    <Textarea
                        readOnly
                        value={loading ? "Crafting the perfect message..." : icebreaker}
                        className="min-h-[120px] pr-12 bg-muted/50"
                        aria-label="Generated icebreaker message"
                    />
                    {!loading && icebreaker && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-2 right-2"
                            onClick={handleCopy}
                            aria-label="Copy message"
                        >
                            <Copy className="h-4 w-4" />
                        </Button>
                    )}
                </div>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
