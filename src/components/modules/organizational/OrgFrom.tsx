"use client"
import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { z } from 'zod';
import { formSchema } from './org.validation';
import { PhoneInput } from '@/components/ui/phone-input';

const OrgForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            first_name: "",
            last_name: "",
            company_name: "",
            job_title: "",
            mobile_number: "",
            number_of_employee: "",
            work_email: "",
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        console.log('Form submitted:', values);
        
        setIsSubmitting(true);

        try {
            const res = await fetch("/api/mail", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...values, formType: "organization" })
            });

            const result = await res.json();
            console.log(result);

            if (res.ok) {
                alert("✅ Organization inquiry submitted successfully!");
                form.reset();
            } else {
                console.error("API Error:", result);
                alert("❌ Failed to submit inquiry: " + (result.error || 'Unknown error'));
            }
        } catch (error) {
            console.error("Error submitting inquiry:", error);
            alert("❌ An error occurred while submitting your inquiry. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3.5 md:space-y-7">
                <div className='flex flex-col md:flex-row items-center gap-6 md:gap-12'>
                    <FormField
                        control={form.control}
                        name="first_name"
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='md:text-2xl !text-secondary font-semibold uppercase'>First Name</FormLabel>
                                <FormControl>
                                    <Input className='px-4 py-3 md:py-5 rounded-[8px] border border-black' {...field} />
                                </FormControl>
                                <FormMessage className='text-red-500 text-left text-sm md:text-base' />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="last_name"
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='md:text-2xl !text-secondary font-semibold uppercase'>Last Name</FormLabel>
                                <FormControl>
                                    <Input className='px-4 py-3 md:py-5 rounded-[8px] border border-black' {...field} />
                                </FormControl>
                                <FormMessage className='text-red-500 text-left text-sm md:text-base' />
                            </FormItem>
                        )}
                    />
                </div>
                <FormField
                    control={form.control}
                    name="job_title"
                    render={({ field }) => (
                        <FormItem className='w-full'>
                            <FormLabel className='md:text-2xl !text-secondary font-semibold uppercase'>Job Title</FormLabel>
                            <FormControl>
                                <Input className='px-4 py-3 md:py-5 rounded-[8px] border border-black' {...field} />
                            </FormControl>
                            <FormMessage className='text-red-500 text-left text-sm md:text-base' />
                        </FormItem>
                    )}
                />
                <div className='flex flex-col md:flex-row items-center gap-6 md:gap-12'>
                    <FormField
                        control={form.control}
                        name="company_name"
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='md:text-2xl !text-secondary font-semibold uppercase'>Company Name</FormLabel>
                                <FormControl>
                                    <Input className='px-4 py-3 md:py-5 rounded-[8px] border border-black' {...field} />
                                </FormControl>
                                <FormMessage className='text-red-500 text-left text-sm md:text-base' />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="number_of_employee"
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='md:text-2xl !text-secondary font-semibold uppercase'>Number Of employee</FormLabel>
                                <FormControl>
                                    <Input className='px-4 py-3 md:py-5 rounded-[8px] border border-black' {...field} />
                                </FormControl>
                                <FormMessage className='text-red-500 text-left text-sm md:text-base' />
                            </FormItem>
                        )}
                    />
                </div>
                <div className='flex flex-col md:flex-row items-center gap-6 md:gap-12'>
                    <FormField
                        control={form.control}
                        name="work_email"
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='md:text-2xl !text-secondary font-semibold uppercase'>Work Email</FormLabel>
                                <FormControl>
                                    <Input className='px-4 py-3 md:py-5 rounded-[8px] border border-black' {...field} />
                                </FormControl>
                                <FormMessage className='text-red-500 text-left text-sm md:text-base' />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="mobile_number"
                        render={({ field }) => (
                            <FormItem className='w-full'>
                                <FormLabel className='md:text-2xl !text-secondary font-semibold uppercase'>Mobile Number</FormLabel>
                                <FormControl>
                                    <PhoneInput className='rounded-[8px] border border-black' defaultCountry='BD' {...field} />
                                </FormControl>
                                <FormMessage className='text-red-500 text-left text-sm md:text-base' />
                            </FormItem>
                        )}
                    />
                </div>
                <div>
                    <Button 
                        size="lg" 
                        className='text-black w-full mt-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed' 
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "SUBMITTING..." : "SUBMIT"}
                    </Button>
                </div>
            </form>
        </Form>
    );
};

export default OrgForm;