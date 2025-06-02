import { FC } from 'react';
import TCCHowToContactCardIconBox from '../ui/core/HowToContact/TCCHowToContactCardIconBox';
import { CalendarIcon, MobilePayIcon, WebIcon } from '@/assets/howtocontact/howtocontactIcon';
import { MoveDown, MoveRight } from 'lucide-react';

interface HowToContactProps {
  bgColor: string;
}




export const HowToContactSteps = [
  {
    icons: <WebIcon />,
    step: "STEP 01",
    text: "Visit our website to learn more about our services"

  },
  {
    icons: <CalendarIcon />,
    step: "STEP 02",
    text: "Book your preferred therapist online based on availability"
  },
  {
    icons: <MobilePayIcon />,
    step: "STEP 03",
    text: "Flexible payment options for your convenience"
  }
]


export const HowToContact: FC<HowToContactProps> = ({ bgColor }) => {
  return (
    <div style={{ backgroundColor: bgColor }}>
      <div className=" py-16  max-w-full w-[1260px] mx-auto md:px-0 px-4  relative overflow-hidden" >


        <div className="relative z-10">

          <div className='text-center mb-8 md:mb-16'>
            <h2 className="text-3xl md:text-[54px] font-bold mb-5 md:mb-11 md:leading-16">
              How to Contact?
            </h2>
            <p className="text-base md:text-xl text-[#393939]  md:leading-6">
              Have questions or ready to book? We&apos;re here for you. No commitments, no <br /> pressure—just support when you need it.
              Reach out today.
            </p>
          </div>


          <div className="flex flex-col lg:flex-row justify-center items-center gap-3 md:gap-6 md:mx-0 mx-5 ">
            {HowToContactSteps.map((step, index) => (
              <div key={index} className="flex md:flex-row flex-col items-center  gap-3 md:gap-6">
                <TCCHowToContactCardIconBox step={step.step} text={step.text} icon={step.icons} />
                {index !== HowToContactSteps.length - 1 && (
                  <div className=" transition-colors duration-300">
                    <MoveRight className='hidden lg:block' size={50} />
                    <MoveDown className='lg:hidden block' size={50} />
                  </div>
                )}
              </div>
            ))}
          </div>





        </div>
      </div>
    </div >
  );
};