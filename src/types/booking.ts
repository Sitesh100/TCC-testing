export type TGender = "male" | "female" | "other";
export type TBookingStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed"
  | "no-show"
  | "rescheduled";

export type TBookingType = "online" | "in-person" | "offline";
export type TPaymentStatus = "success" | "failed" | "pending" | "refunded";

export type TService = {
  service_name: string;
  service_provider_name: string;
};
export type TUser = {
  name: string;
  age: number;
  gender: TGender;
  profession?: string;
  institution?: string;
};

export type TBooking = {
  number_of_session: number;
  booking_type: TBookingType;
  booking_date: Date;
  booking_time: string;
  user: TUser;
  mobile: string;
  district: string;
  email?: string;
  service: TService;
  booking_status: TBookingStatus;
  payment_status: TPaymentStatus;
  booking_amount: {
    base_fee: string;
    discount?: number;
    tax?: number;
    total: string;
  };
  isDeleted?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type TConfusionFormValues = {
  name: string;
  mobile: number;
  problem: string;
};

export type TOrgForm = {
  first_name: string;
  last_name: string;
  job_title: string;
  company_name: string;
  number_of_employee: number;
  work_email: string;
  mobile_number: number;
};
