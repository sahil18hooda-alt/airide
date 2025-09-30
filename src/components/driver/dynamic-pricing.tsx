'use client';
import { useState } from 'react';
import { Zap, Sparkles } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { suggestPrice, SuggestPriceOutput } from '@/ai/flows/dynamic-price-suggestion';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

const formSchema = z.object({
  distance: z.coerce.number().min(1, 'Distance must be at least 1 mile.'),
  duration: z.coerce.number().min(5, 'Duration must be at least 5 minutes.'),
  demand: z.string(),
  weather: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export function DynamicPricing() {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<SuggestPriceOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      distance: 10,
      duration: 25,
      demand: 'High',
      weather: 'Clear',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestPrice({
        distanceMiles: values.distance,
        durationMinutes: values.duration,
        currentDemand: values.demand,
        weatherConditions: values.weather,
        fuelPrice: 3.5, // Example value
        localEvents: 'None', // Example value
      });
      setSuggestion(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Pricing Error',
        description: 'Could not suggest a price. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="text-primary" />
          <span>AI Dynamic Pricing</span>
        </CardTitle>
        <CardDescription>
          Get fair and transparent price suggestions for any ride.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="distance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Distance (miles)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Duration (mins)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="demand"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Demand</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Very High">Very High</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="weather"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weather</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Clear">Clear</SelectItem>
                        <SelectItem value="Rainy">Rainy</SelectItem>
                        <SelectItem value="Snowy">Snowy</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Button type="submit" disabled={loading} className="w-full">
              <Sparkles className="mr-2" />
              {loading ? 'Calculating...' : 'Suggest Price'}
            </Button>
          </form>
        </Form>
        {loading && (
          <div className="space-y-2 pt-4">
            <Skeleton className="h-10 w-1/2 self-center" />
            <Skeleton className="h-4 w-full" />
          </div>
        )}
        {suggestion && (
          <div className="space-y-4 rounded-lg border bg-secondary/30 p-4 text-center">
            <p className="text-sm text-muted-foreground">Suggested Fare</p>
            <div className="flex justify-center items-baseline gap-4">
              <p className="text-4xl font-bold text-primary">
                ${suggestion.suggestedPrice.toFixed(2)}
              </p>
              <p className="text-2xl font-bold text-muted-foreground">
                ₹{suggestion.suggestedPriceInr.toFixed(2)}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold">Influencing Factors:</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                {suggestion.reasoning}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
