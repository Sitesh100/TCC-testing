'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formSchema, ConfirmBookFormValues } from './confirmBook.validation';
import { PhoneInput } from '@/components/ui/phone-input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';

import { format } from "date-fns"


export const ConfirmBookForm = () => {
  const form = useForm<ConfirmBookFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numberOfSessions: "",
      type: "ONLINE",
      date: "",
      timeSlot: "",
      yourName: "",
      mobile: "",
      district: "",
      age: "",
      gender: "",
      profession: "",
      institution: "",
      email: "",
      service: "",
      providerName: "",
      feePerSession: "2300",
      promoCode: "",
    },
  });

  const onSubmit = (values: ConfirmBookFormValues) => {
    console.log('Form submitted:', values);

  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Column */}
          <div className="space-y-6 bg-[#f5ecfc] rounded-md px-6 py-10 w-[552px]">
            {/* Number of Sessions */}
            <FormField
              control={form.control}
              name="numberOfSessions"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    NUMBER OF SESSION
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="WRITE NUMBER OF SESSIONS"
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Type */}
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase">
                    TYPE
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="px-4 py-5 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="ONLINE">ONLINE</SelectItem>
                      <SelectItem value="OFFLINE">OFFLINE</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Choose a Date */}
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase">
                    CHOOSE A DATE
                  </FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-[240px] pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        onSelect={field.onChange}

                        captionLayout="dropdown"
                      />
                    </PopoverContent>
                  </Popover>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Choose a Time Slot */}
            <FormField
              control={form.control}
              name="timeSlot"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    CHOOSE A TIME SLOT
                  </FormLabel>
                  {/* <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="px-4 py-5 rounded-[8px] border md:w-[348px] bg-white h-[50px] border-black">
                        <SelectValue placeholder="Select time slot" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="9:00-10:00">9:00 AM - 10:00 AM</SelectItem>
                      <SelectItem value="10:00-11:00">10:00 AM - 11:00 AM</SelectItem>
                      <SelectItem value="11:00-12:00">11:00 AM - 12:00 PM</SelectItem>
                      <SelectItem value="2:00-3:00">2:00 PM - 3:00 PM</SelectItem>
                      <SelectItem value="3:00-4:00">3:00 PM - 4:00 PM</SelectItem>
                      <SelectItem value="4:00-5:00">4:00 PM - 5:00 PM</SelectItem>
                    </SelectContent>
                  </Select> */}
                  <Input
                    type='time'
                    step="1"
                    id="time"
                    placeholder="WRITE NUMBER OF SESSIONS"
                    className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black"
                    {...field}
                  />
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Your Name */}
            <FormField
              control={form.control}
              name="yourName"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[120px] font-semibold text-gray-700 uppercase leading-tight">
                    YOUR NAME *
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="WRITE YOUR NAME"
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Mobile */}
            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    MOBILE *
                  </FormLabel>
                  <FormControl>
                    <PhoneInput
                      className=" rounded-[8px] border md:w-[348px] bg-white  border-black"
                      defaultCountry="BD"
                      {...field}
                    />
                    <Input
                      placeholder="WRITE PHONE NUMBER"
                      type="tel"

                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* District */}
            <FormField
              control={form.control}
              name="district"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    DISTRICT *
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="px-4 py-5 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black">
                        <SelectValue placeholder="Select district" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Dhaka">Dhaka</SelectItem>
                      <SelectItem value="Chittagong">Chittagong</SelectItem>
                      <SelectItem value="Sylhet">Sylhet</SelectItem>
                      <SelectItem value="Rajshahi">Rajshahi</SelectItem>
                      <SelectItem value="Khulna">Khulna</SelectItem>
                      <SelectItem value="Barisal">Barisal</SelectItem>
                      <SelectItem value="Rangpur">Rangpur</SelectItem>
                      <SelectItem value="Mymensingh">Mymensingh</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Age */}
            <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    AGE *
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="YOUR AGE"
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Gender */}
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    GENDER *
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="px-4 py-5 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Profession */}
            <FormField
              control={form.control}
              name="profession"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    PROFESSION (OPTIONAL)
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="ENTER YOUR PROFESSION"
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Institution */}
            <FormField
              control={form.control}
              name="institution"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    INSTITUTION (OPTIONAL)
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="ENTER YOUR INSTITUTION NAME"
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    EMAIL (OPTIONAL)
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="ENTER EMAIL ADDRESS"
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-white h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />
          </div>

          {/* Right Column */}
          <div className="space-y-6 bg-[#FBF6FF] rounded-md px-6 py-10 w-[456px] h-[400px]">
            {/* Service */}
            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    SERVICE
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="NAME"
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-transparent h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Provider Name */}
            <FormField
              control={form.control}
              name="providerName"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    PROVIDER NAME
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="NAME"
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] text-black bg-transparent h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Fee Per Session */}
            <FormField
              control={form.control}
              name="feePerSession"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    FEE PER SESSION
                  </FormLabel>
                  <FormControl>
                    <Input
                      readOnly
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-transparent h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Promo Code */}
            <FormField
              control={form.control}
              name="promoCode"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-lg md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    PROMO CODE
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="px-4 py-2 rounded-[8px] border md:w-[348px] bg-whitex h-[45px] border-black"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-left" />
                </FormItem>
              )}
            />

            {/* Confirm Button */}
            <div className="pt-4">
              <Button
                type="submit"
                className="w-full bg-yellow-400 text-md hover:bg-yellow-500 text-black font-semibold py-4 px-6 rounded-md transition duration-200 h-[48px]"
              >
                CONFIRM BOOKING
              </Button>
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
};