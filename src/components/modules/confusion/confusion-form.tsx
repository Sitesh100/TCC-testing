'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { confusionFormSchema, ConfusionFormValues } from './confusion.validation';

interface ConfusionFormProps {
  onSubmit: (values: ConfusionFormValues) => void;
}

export const ConfusionForm = ({ onSubmit }: ConfusionFormProps) => {
  const form = useForm<ConfusionFormValues>({
    resolver: zodResolver(confusionFormSchema),
    defaultValues: {
      name: '',
      mobile: '',
      problem: ''
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Name Field */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xl font-semibold text-gray-700 uppercase">
                WRITE YOUR NAME
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="NAME"
                  className="px-4 py-3 rounded-[8px] border h-[45px] border-gray-900 focus-visible:ring-blue-500"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />

        {/* Mobile Field */}
        <FormField
          control={form.control}
          name="mobile"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xl font-semibold text-gray-700 uppercase">
                YOUR PHONE NUMBER
              </FormLabel>
              <FormControl>
                <Input
                  type="tel"
                  placeholder="MOBILE"
                  className="px-4 py-3 rounded-[8px] border h-[45px] border-gray-900 focus-visible:ring-blue-500"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />

        {/* Problem Field */}
        <FormField
          control={form.control}
          name="problem"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xl font-semibold text-gray-700 uppercase">
                YOUR PROBLEM
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="DESCRIBE YOUR ISSUE"
                  className="px-4 py-3 rounded-[8px] border border-gray-900 h-[200px] focus-visible:ring-blue-500 min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-6 rounded-[8px] uppercase"
        >
          SUBMIT QUERY
        </Button>
      </form>
    </Form>
  );
};