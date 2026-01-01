'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2 } from 'lucide-react';
import { FormSchema } from '@/lib/types';

const formSchema = z.object({
  typingSpeed: z.string().refine(val => !isNaN(Number(val)) && Number(val) > 0 && Number(val) <= 200, {
    message: "Must be a number between 1 and 200.",
  }),
  screenTime: z.string().refine(val => !isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 24, {
    message: "Must be a number between 0 and 24.",
  }),
  nightUsage: z.string().refine(val => !isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 360, {
    message: "Must be a number between 0 and 360.",
  }),
});

interface DataInputFormProps {
  onSubmit: (data: z.infer<typeof formSchema>) => void;
  isLoading: boolean;
}

export function DataInputForm({ onSubmit, isLoading }: DataInputFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      typingSpeed: "40",
      screenTime: "5.5",
      nightUsage: "30",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="typingSpeed"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Avg. Typing Speed (WPM)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 45" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="screenTime"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Screen Time Today (hours)</FormLabel>
              <FormControl>
                <Input type="number" step="0.1" placeholder="e.g., 6.5" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="nightUsage"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Late-Night Usage (minutes, 11pm-5am)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="e.g., 25" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            'Log Today\'s Data'
          )}
        </Button>
      </form>
    </Form>
  );
}
