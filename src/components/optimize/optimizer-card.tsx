'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { getStorageSuggestionAction } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2 } from 'lucide-react';

export function OptimizerCard() {
  const { toast } = useToast();
  const [conditions, setConditions] = React.useState('');
  const [suggestion, setSuggestion] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setSuggestion('');

    const result = await getStorageSuggestionAction(conditions);

    if (result.success) {
      setSuggestion(result.success);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Get AI Recommendations</CardTitle>
            <CardDescription>
              Based on your current inventory, describe your storage conditions (e.g., "small fridge, large pantry, average humidity") to get optimal storage tips.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full items-center gap-4">
              <div className="flex flex-col space-y-1.5">
                <Label htmlFor="conditions">Storage Conditions</Label>
                <Textarea
                  id="conditions"
                  placeholder="e.g., Small fridge, large pantry, dry basement..."
                  value={conditions}
                  onChange={(e) => setConditions(e.target.value)}
                  required
                />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Generating...' : 'Get Recommendations'}
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
            <CardTitle>AI Suggestions</CardTitle>
            <CardDescription>Optimal storage strategies recommended by our AI.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
            {isLoading && (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <Loader2 className="h-8 w-8 animate-spin mb-4" />
                    <p>Analyzing your inventory...</p>
                </div>
            )}
            {!isLoading && !suggestion && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <Bot className="h-10 w-10 mb-4" />
                    <p>Your storage suggestions will appear here.</p>
                </div>
            )}
            {suggestion && (
                 <div className="prose prose-sm max-w-none text-foreground">
                    <p>{suggestion}</p>
                 </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
