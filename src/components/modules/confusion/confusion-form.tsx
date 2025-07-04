'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { confusionFormSchema, ConfusionFormValues } from './confusion.validation';
import { useState } from 'react';

export const ConfusionForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ConfusionFormValues>({
    resolver: zodResolver(confusionFormSchema),
    defaultValues: {
      name: '',
      mobile: '',
      problem: ''
    },
  });

  const onSubmit = async (values: ConfusionFormValues) => {
    console.log('Form submitted:', values);
    
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, formType: "confusion" })
      });

      const result = await res.json();
      console.log(result);

      if (res.ok) {
        alert("✅ Query submitted successfully!");
        form.reset();
      } else {
        console.error("API Error:", result);
        alert("❌ Failed to submit query: " + (result.error || 'Unknown error'));
      }
    } catch (error) {
      console.error("Error submitting query:", error);
      alert("❌ An error occurred while submitting your query. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
          disabled={isSubmitting}
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-6 rounded-[8px] uppercase disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "SUBMITTING..." : "SUBMIT QUERY"}
        </Button>
      </form>
    </Form>
  );
};