import Image from "next/image"
import { HowToContact } from "@/components/shareds/HowToContact"

const page = () => {
  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <section className="hero w-full min-h-screen bg-[#fee9ff] px-4 md:px-8 lg:px-[8vw] pt-16 md:pt-20">
        <div className="max-w-7xl mx-auto mt-5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 min-h-[80vh]">
            <div className="flex-1 max-w-2xl text-center lg:text-left">
              <h1 className="text-3xl md:text-4xl lg:text-[54px] font-bold leading-tight mb-6 text-gray-900">
                Training Programs at The <span className="bg-gradient-to-r from-[#f098f5]  to-[#b14bb7] bg-clip-text text-transparent">Compassion Collaborative</span>
              </h1>
              <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-800">
                Mental Health Training and Capacity Building:
              </h2>
              <p className="text-base md:text-lg lg:text-xl leading-relaxed text-gray-700">
                At TCC, we are committed to building mental health awareness and capacity building in mental health
                care. Our training programs are thoughtfully designed to benefit a wide range of individuals from mental
                health professionals seeking to enhance their skills to individuals who want to maintain their own
                well-being or support others through difficult times.
              </p>
            </div>
            <div className="flex-1 flex justify-center lg:justify-end">
              <div className="relative">
                <Image
                  src="/assets/training.svg"
                  width={400}
                  height={400}
                  alt="assessment"
                  className="w-full max-w-md lg:max-w-lg xl:max-w-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Training Cards */}
      <section className="py-16 md:py-20 px-4 md:px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* For Mental Health Professionals */}
            <div className="group">
              <div className="p-8 lg:p-10 bg-[#E6E8FA] rounded-2xl h-full flex flex-col justify-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-gray-900 leading-tight">
                  For Mental Health Professionals
                </h3>
                <p className="text-lg md:text-xl leading-relaxed text-gray-700">
                  We offer professional training and clinical supervision to support Continuous Professional Development
                  (CPD). Our structured training programs help psychologists, counselors, and therapists advance their
                  assessment and intervention techniques. Clinical supervision offers a reflective space for
                  professionals to refine ethical practices, ensuring high-quality care.
                </p>
              </div>
            </div>

            {/* For Students, Volunteers, and Allied Professionals */}
            <div className="group">
              <div className="p-8 lg:p-10 bg-[#FFF3E7] rounded-2xl h-full flex flex-col justify-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-gray-900 leading-tight">
                  For Students, Volunteers, and Allied Professionals
                </h3>
                <p className="text-lg md:text-xl leading-relaxed text-gray-700">
                  Our accessible programs provide mental health education for workers, volunteers, educators, healthcare
                  workers, and other professionals. These sessions focus on understanding mental health, recognizing
                  early signs of distress, developing basic psychological support skills, and promoting emotional
                  resilience. Our aim is to cultivate a compassionate, informed society where mental well-being is
                  prioritized.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Can Benefit from Our Training? */}
      <section className="py-16 md:py-20 px-4 md:px-8 lg:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16 text-gray-900 max-w-4xl mx-auto leading-tight">
            Who Can Benefit from Our Training?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Mental Health Professionals */}
            <div className="group">
              <div className="p-6 lg:p-8 bg-[#DAF5FF] rounded-2xl h-full transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h4 className="text-xl md:text-2xl font-bold mb-4 text-gray-900">Mental Health Professionals</h4>
                <p className="text-base md:text-lg leading-relaxed text-gray-700">
                  Learn advanced techniques and build capacity to deliver more effective and empathetic services.
                </p>
              </div>
            </div>

            {/* Individuals Facing Mental Health Challenges */}
            <div className="group">
              <div className="p-6 lg:p-8 bg-[#FFFADF] rounded-2xl h-full transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h4 className="text-xl md:text-2xl font-bold mb-4 text-gray-900">
                  Individuals Facing Mental Health Challenges
                </h4>
                <p className="text-base md:text-lg leading-relaxed text-gray-700">
                  Gain practical tools to better manage your mental health and navigate life&apos;s challenges.
                </p>
              </div>
            </div>

            {/* Supporting Friends & Family Members */}
            <div className="group">
              <div className="p-6 lg:p-8 bg-[#FFE0F5] rounded-2xl h-full transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h4 className="text-xl md:text-2xl font-bold mb-4 text-gray-900">
                  Supporting Friends & Family Members
                </h4>
                <p className="text-base md:text-lg leading-relaxed text-gray-700">
                  Discover ways to provide meaningful emotional support to loved ones in need.
                </p>
              </div>
            </div>

            {/* Mental Health Champions/Volunteers */}
            <div className="group">
              <div className="p-6 lg:p-8 bg-[#E8FFE2] rounded-2xl h-full transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h4 className="text-xl md:text-2xl font-bold mb-4 text-gray-900">Mental Health Champions/Volunteers</h4>
                <p className="text-base md:text-lg leading-relaxed text-gray-700">
                  Advocate for mental well-being, support communities, and promote meaningful action.
                </p>
              </div>
            </div>

            {/* Anyone Interested in Mental Well-Being */}
            <div className="group md:col-span-2 lg:col-span-1">
              <div className="p-6 lg:p-8 bg-[#D7E6FF] rounded-2xl h-full transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <h4 className="text-xl md:text-2xl font-bold mb-4 text-gray-900">
                  Anyone Interested in Mental Well-Being
                </h4>
                <p className="text-base md:text-lg leading-relaxed text-gray-700">
                  Learn evidence-based practices to maintain good mental health and build resilience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="py-16 md:py-20 px-4 md:px-8 lg:px-16 bg-[#FFFBE6]">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16 text-gray-900">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="group">
              <div className="border-2 border-gray-900 rounded-2xl p-6 lg:p-8 h-full flex items-center justify-center transition-all duration-300 hover:bg-gray-900 hover:text-white hover:scale-105">
                <p className="text-lg md:text-xl font-semibold leading-tight text-center">
                  Capacity-building trainings and workshops for therapists and counselors
                </p>
              </div>
            </div>
            <div className="group">
              <div className="border-2 border-gray-900 rounded-2xl p-6 lg:p-8 h-full flex items-center justify-center transition-all duration-300 hover:bg-gray-900 hover:text-white hover:scale-105">
                <p className="text-lg md:text-xl font-semibold leading-tight text-center">
                  Emotional support training for friends, family, caregivers and volunteers
                </p>
              </div>
            </div>
            <div className="group">
              <div className="border-2 border-gray-900 rounded-2xl p-6 lg:p-8 h-full flex items-center justify-center transition-all duration-300 hover:bg-gray-900 hover:text-white hover:scale-105">
                <p className="text-lg md:text-xl font-semibold leading-tight text-center">
                  Mental health management techniques for individuals
                </p>
              </div>
            </div>
            <div className="group">
              <div className="border-2 border-gray-900 rounded-2xl p-6 lg:p-8 h-full flex items-center justify-center transition-all duration-300 hover:bg-gray-900 hover:text-white hover:scale-105">
                <p className="text-lg md:text-xl font-semibold leading-tight text-center">
                  Well-being sessions to promote resilience and self-care
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training session */}
      <section className="py-16 md:py-20 px-4 md:px-8 lg:px-40 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
           
              <div className="relative">
                <Image
                  src="/assets/train-session.svg"
                  alt="training"
                  width={500}
                  height={500}
                  className="w-full max-w-md lg:max-w-lg xl:max-w-3xl"
                />
             
            </div>
            <div className="flex-1 text-center max-w-2xl lg:text-left">
              <p className="text-xl md:text-2xl font-semibold leading-relaxed text-gray-900">
                Our training sessions are led by experienced professionals dedicated to helping participants develop
                impactful skills and insights. Whether you&apos;re a professional or someone passionate about mental health,
                TCC&apos;s programs empower you with knowledge and tools for positive change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action strip */}
      <section className="bg-[#FFD400] py-4 md:py-6 px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-2xl md:text-2xl lg:text-3xl font-bold text-gray-900 leading-tight">
            Join us in fostering a compassionate and mentally healthy community.
          </p>
        </div>
      </section>

      <HowToContact bgColor="#ffffff" />
    </div>
  )
}

export default page
