import React from "react";

const page = () => {

    const services = [
    {
      title: "Psychotherapy",
      description: "We offer individual therapy, couples counseling, family therapy, and psychiatric consultations, both in-person and online—tailored to your unique needs.",
      price: "1500-2000 BDT",
      duration: "60-70 minutes",
      bgColor: "bg-blue-100",
      borderColor: "border-blue-200"
    },
    {
      title: "Psychiatric Support",
      description: "The Compassion Collaborative provides empathetic, non-judgmental psychiatric consultations, prioritizing your well-being through personalized treatment plans that respect your values and create a safe space for healing.",
      price: "1500-2000 BDT",
      duration: "30-40 minutes",
      bgColor: "bg-green-100",
      borderColor: "border-green-200"
    },
    {
      title: "Single Session Therapy (SST)",
      description: "A first in Bangladesh! Our innovative Single Session Therapy (SST) is designed for those seeking immediate, focused, and solution-driven support in just one session. It's flexible, accessible, and an effective way to address pressing concerns without long-term commitment.",
      price: "1500-2000 BDT",
      duration: "80-90 minutes",
      bgColor: "bg-yellow-100",
      borderColor: "border-yellow-200"
    },
    {
      title: "Support Groups For Shared Healing",
      description: "We host both peer-led and expert-led support groups, fostering connection, validation, and collective growth for individuals facing similar challenges.",
      price: "1500-2000 BDT",
      duration: "60-70 minutes",
      bgColor: "bg-purple-100",
      borderColor: "border-purple-200"
    },
    {
      title: "Mental Health Training & Capacity Building",
      description: "Our training programs equip professionals, caregivers, and individuals with essential mental health skills, empowering them to support themselves and others effectively.",
      price: "1500-2000 BDT",
      duration: "60-70 minutes",
      bgColor: "bg-pink-100",
      borderColor: "border-pink-200"
    },
    {
      title: "Specialized Care Units",
      description: "At TCC, we provide compassionate, comprehensive support for individuals experiencing memory loss, confusion, difficulty with daily tasks, and personality changes.",
      price: "",
      duration: "",
      bgColor: "bg-red-100",
      borderColor: "border-red-200"
    }
  ];

  return (
    <div>
      <div className="support-groups w-full bg-[#FFD2BB] px-[8vw] pt-[20vh] flex flex-col items-center gap-8 h-[56vh]">
        <h2 className="md:text-[54px] text-[30px] font-bold mt-8">Book a Session</h2>
       <p className='md:text-[22px] text-[14px] text-gray-600 -mt-8 font-semibold text-center w-[35vw]'>
          Book a virtual session with any therapist from anywhere, or visit us
          in person.
        </p>
      </div>
      {/* service */}
      <div className="max-w-6xl mx-auto mt-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Select a service according to your need.
          </h1>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`${service.bgColor} ${service.borderColor} border rounded-lg p-6  shadow-sm hover:shadow-md transition-shadow duration-200`}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {service.title}
              </h2>
              
              <p className="text-gray-700 text-xl leading-relaxed mb-6 w-[80%]">
                {service.description}
              </p>

              {/* Price and Duration Tags */}
              {(service.price || service.duration) && (
                <div className="flex flex-wrap gap-3">
                  {service.price && (
                    <span className="inline-flex items-center px-3 py-1 rounded-xl text-lg font-medium bg-white bg-opacity-70 text-gray-700 border border-gray-300">
                      {service.price}
                    </span>
                  )}
                  {service.duration && (
                    <span className="inline-flex items-center px-3 py-1 rounded-xl text-lg font-medium bg-white bg-opacity-70 text-gray-700 border border-gray-300">
                      {service.duration}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* book custant */}
      <div className="px-32 py-10 mb-16 mt-8">
 <div className="border-[1px] border-black rounded-2xl w-full h-[30vh] p-10 text-center">
        <h2 className="text-5xl font-bold">Not Sure Which Consultation to Book?</h2>
        <button className="bg-[#FFD400] px-10 py-3 text-lg mt-8 rounded-md font-semibold">Let's Talk</button>

      </div>
      </div>
     
    </div>
  );
};

export default page;
