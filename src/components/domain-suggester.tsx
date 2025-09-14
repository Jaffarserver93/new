'use client';

import { useState } from 'react';
import { useFormState } from 'react-dom';
import { Search, Loader2, Sparkles } from 'lucide-react';

import { suggestDomainNames, type SuggestDomainNamesOutput } from '@/ai/flows/domain-name-suggestion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const initialState: SuggestDomainNamesOutput = {
  suggestions: [],
};

export function DomainSuggester() {
  const [formState, formAction] = useFormState(suggestDomainNames, initialState);
  const [pending, setPending] = useState(false);

  const handleFormAction = async (formData: FormData) => {
    setPending(true);
    await formAction(formData as any);
    setPending(false);
  };

  return (
    <div className="mt-12 w-full max-w-2xl mx-auto">
      <Card className="glass-card shadow-lg">
        <CardContent className="p-6">
          <form action={handleFormAction} className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative flex-grow w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                name="keywords"
                type="text"
                placeholder="e.g., 'awesome indian gamer'"
                required
                className="pl-10 h-12 text-lg"
                aria-label="Keywords for domain name"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full sm:w-auto h-12 text-lg font-bold bg-red-gradient transition-transform hover:scale-105"
              disabled={pending}
            >
              {pending ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Suggest
                </>
              )}
            </Button>
          </form>
          {formState?.suggestions && formState.suggestions.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-lg text-center mb-4">Available Domains:</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
                {formState.suggestions.map((domain, index) => (
                  <li key={index}>
                    <Button variant="ghost" className="w-full h-auto py-2 text-base transition-colors hover:bg-primary/20">
                      {domain}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
