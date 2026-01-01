'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { getShareableMessage } from '@/app/actions';
import { Loader2, Share2, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function ShareFeature() {
  const [sentences, setSentences] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateMessages = async () => {
    setIsLoading(true);
    try {
      const result = await getShareableMessage('feeling more mindful and focused');
      setSentences([result.sentence1, result.sentence2]);
    } catch (error) {
      console.error('Failed to generate shareable message:', error);
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: 'Could not generate a message. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
      description: 'You can now share this message with your friends.',
    });
  };

  if (!sentences) {
    return (
      <Button onClick={handleGenerateMessages} disabled={isLoading} variant="outline">
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Share2 className="mr-2 h-4 w-4" />
        )}
        Share with a Friend
      </Button>
    );
  }

  return (
    <div className="w-full space-y-3 rounded-lg border bg-card p-4 text-card-foreground shadow-sm animate-in fade-in-20">
        <p className="text-sm font-medium text-center">Encourage a friend to join you!</p>
        {sentences.map((sentence, index) => (
            <div key={index} className="flex items-center gap-2 rounded-md border bg-background p-2">
                <p className="flex-grow text-sm text-muted-foreground italic">"{sentence}"</p>
                <Button variant="ghost" size="icon" onClick={() => handleCopy(sentence)} aria-label="Copy message">
                    <Copy className="h-4 w-4" />
                </Button>
            </div>
        ))}
    </div>
  );
}
