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
import { useEffect, useState } from 'react';

export const ConfirmBookForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<ConfirmBookFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numberOfSessions: "",
      type: undefined,
      date: new Date(),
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
      feePerSession: "",
      promoCode: "",
    },
  });

  
  const extractBaseFee = (feeString: string): number => {
  
    const match = feeString.match(/(\d+)(?:-\d+)?/);
    return match ? parseInt(match[1]) : 2300;
  };

  const parseTimeSlot = (timeSlot: string, date: Date): Date => {
    const [startTime] = timeSlot.split('-');
    const [hours, minutes] = startTime.split(':');
    const bookingDate = new Date(date);
    bookingDate.setHours(parseInt(hours), parseInt(minutes || '0'), 0, 0);
    return bookingDate;
  };

  const onSubmit = async (values: ConfirmBookFormValues) => {
    console.log('Form submitted:', values);
    
    setIsSubmitting(true);
    
    try {
      const baseFee = extractBaseFee(values.feePerSession);
      const numberOfSessions = parseInt(values.numberOfSessions);
      const totalAmount = baseFee * numberOfSessions;

      const booking = {
        number_of_session: numberOfSessions,
        booking_type: values.type?.toLowerCase(),
        booking_date: values.date.toString(), 
        booking_time: parseTimeSlot(values.timeSlot, values.date).toString(), 
        user: {
          name: values.yourName,
          age: parseInt(values.age),
          gender: values.gender?.toLowerCase(),
          profession: values.profession || "",
          institution: values.institution || ""
        },
        mobile: values.mobile,
        district: values.district,
        email: values.email || "",
        service: {
          service_name: values.service,
          service_provider_name: values.providerName
        },
        booking_status: "pending",
        payment_status: "pending",
        booking_amount: {
          base_fee: baseFee,
          discount: 0, 
          tax: 0,
          total: totalAmount
        },
        isDeleted: false,
        createdAt: new Date().toString(), 
        updatedAt: new Date().toString()  
      };

      console.log("Booking payload:", booking);

      const res = await fetch("/api/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking)
      });

      const result = await res.json();
      
      if (res.ok) {
        alert("✅ Booking submitted successfully!");
        form.reset(); 
      } else {
        console.error("API Error:", result);
        alert("❌ Failed to submit booking: " + (result.error || 'Unknown error'));
      }
    } catch (error) {
      console.error("Error submitting booking:", error);
      alert("❌ An error occurred while submitting the booking. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Service options for the dropdown
  const serviceOptions = [
    {
      value: "Psychological Assessment",
      label: "Psychological Assessment (10500-14000 Taka)",
      fee: "10500-14000 Taka"
    },
    {
      value: "Individual Psychotherapy",
      label: "Individual Psychotherapy (2000-7000 Taka)",
      fee: "2000-7000 Taka"
    },
    {
      value: "Couple & Family therapy",
      label: "Couple & Family therapy (8000 Taka)",
      fee: "8000 Taka"
    },
    {
      value: "Single Session Therapy (SST)",
      label: "Single Session Therapy (SST) (4000-5500 Taka)",
      fee: "4000-5500 Taka"
    },
    {
      value: "Psychiatric Consultations",
      label: "Psychiatric Consultations (2300-2500 Taka)",
      fee: "2300-2500 Taka"
    }
  ];

  // Watch the service field to update feePerSession
  const selectedService = form.watch("service");

  useEffect(() => {
    if (selectedService) {
      const selectedOption = serviceOptions.find(option => option.value === selectedService);
      if (selectedOption) {
        form.setValue("feePerSession", selectedOption.fee);
      }
    }
  }, [selectedService, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 md:space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
          {/* Left Column */}
          <div className="space-y-3 md:space-y-6 bg-[#F9F3FF] rounded-md md:px-6 px-3 py-5 md:py-10">
            {/* Number of Sessions */}
            <FormField
              control={form.control}
              name="numberOfSessions"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    NUMBER OF SESSION
                  </FormLabel>
                  <div>
                    <FormControl>
                      <Input
                        placeholder="WRITE NUMBER OF SESSIONS"
                        className="md:px-4 md:py-2  rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Type */}
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase">
                    TYPE
                  </FormLabel>
                  <div>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="px-4 py-5 rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ONLINE">ONLINE</SelectItem>
                        <SelectItem value="OFFLINE">OFFLINE</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Choose a Date */}
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase">
                    CHOOSE A DATE
                  </FormLabel>
                  <div>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "px-4 py-5 rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black",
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
                          selected={field.value}
                          onSelect={field.onChange}
                          captionLayout="dropdown"
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Choose a Time Slot */}
            <FormField
              control={form.control}
              name="timeSlot"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    CHOOSE A TIME SLOT
                  </FormLabel>
                  <div>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="px-4 py-5 rounded-[8px] border w-full md:w-[348px] bg-white h-[50px] border-black">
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
                    </Select>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Your Name */}
            <FormField
              control={form.control}
              name="yourName"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[120px] font-semibold text-gray-700 uppercase leading-tight">
                    YOUR NAME *
                  </FormLabel>
                  <div>
                    <FormControl>
                      <Input
                        placeholder="WRITE YOUR NAME"
                        className="md:px-4 md:py-2  rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Mobile */}
            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    MOBILE *
                  </FormLabel>
                  <div>
                    <FormControl>
                      <PhoneInput
                        className=" rounded-[8px] border w-full md:w-[348px] bg-white  border-black"
                        defaultCountry="BD"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* District */}
            <FormField
              control={form.control}
              name="district"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    DISTRICT *
                  </FormLabel>
                  <div>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="px-4 py-5 rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black">
                          <SelectValue placeholder="SELECT DISTRICT" />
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
                  </div>
                </FormItem>
              )}
            />

            {/* Age */}
            <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    AGE *
                  </FormLabel>
                  <div>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="YOUR AGE"
                        className="md:px-4 md:py-2  rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Gender */}
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    GENDER *
                  </FormLabel>
                  <div>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="px-4 py-5 rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black">
                          <SelectValue placeholder="SELECT GENDER" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Profession */}
            <FormField
              control={form.control}
              name="profession"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    PROFESSION (OPTIONAL)
                  </FormLabel>
                  <div>
                    <FormControl>
                      <Input
                        placeholder="ENTER YOUR PROFESSION"
                        className="md:px-4 md:py-2  rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Institution */}
            <FormField
              control={form.control}
              name="institution"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    INSTITUTION (OPTIONAL)
                  </FormLabel>
                  <div>
                    <FormControl>
                      <Input
                        placeholder="ENTER YOUR INSTITUTION NAME"
                        className="md:px-4 md:py-2  rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    EMAIL
                  </FormLabel>
                  <div>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="ENTER EMAIL ADDRESS"
                        className="md:px-4 md:py-2  rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />
          </div>

          {/* Right Column */}
          <div className="space-y-3 md:space-y-6 h-fit bg-[#F9F3FF] md:mt-0 mt-13 rounded-md md:px-6 px-3 py-5 md:py-10">
            {/* Service Dropdown */}
            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    SERVICE
                  </FormLabel>
                  <div>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="px-4 py-5 rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black">
                          <SelectValue placeholder="SELECT SERVICE" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {serviceOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.value}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Provider Name */}
            <FormField
              control={form.control}
              name="providerName"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    PROVIDER NAME
                  </FormLabel>
                  <div>
                    <FormControl>
                      <Input
                        placeholder="PROVIDER NAME"
                        className="md:px-4 md:py-2  rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Fee Per Session - Now a read-only input that updates based on service */}
            <FormField
              control={form.control}
              name="feePerSession"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    FEE PER SESSION
                  </FormLabel>
                  <div>
                    <FormControl>
                      <Input
                        className="md:px-4 md:py-2 rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black"
                        {...field}
                        readOnly
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Promo Code */}
            <FormField
              control={form.control}
              name="promoCode"
              render={({ field }) => (
                <FormItem className='flex items-start md:items-center justify-between md:flex-row flex-col'>
                  <FormLabel className="text-base md:w-[110px] font-semibold text-gray-700 uppercase leading-tight">
                    PROMO CODE
                  </FormLabel>
                  <div>
                    <FormControl>
                      <Input
                        className="md:px-4 md:py-2  rounded-[8px] border w-full md:w-[348px] bg-white h-[45px] border-black"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-red-500 text-left" />
                  </div>
                </FormItem>
              )}
            />

            {/* Confirm Button */}
            <div className="pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-400 text-md hover:bg-yellow-500 text-black font-semibold py-4 px-6 rounded-md transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "SUBMITTING..." : "CONFIRM BOOKING"}
              </Button>
            </div>
          </div>
        </div>
      </form>
    </Form>
  );
};