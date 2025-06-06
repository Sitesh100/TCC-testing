import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  UserCheck, 
  Globe, 
  LogOut 
} from 'lucide-react';
import logoImage from "@/assets/logo/tcclogo.svg";
import Image from 'next/image';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
  icon, 
  label, 
  isActive = false, 
  onClick 
}) => {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors duration-200 rounded-lg mx-2 ${
        isActive 
          ? 'bg-blue-50 text-[#00ADEE] border-r-2 border-[#00ADEE]' 
          : 'text-[#757575] hover:bg-gray-50 hover:text-gray-900'
      }`}
      onClick={onClick}
    >
      <div className={`w-5 h-5 ${isActive ? 'text-[#00ADEE]' : 'text-[#757575]'}`}>
        {icon}
      </div>
      <span className="font-medium text-sm">{label}</span>
    </div>
  );
};

const SideBar: React.FC = () => {
  const [activeItem, setActiveItem] = React.useState('Dashboard');

  const menuItems = [
    {
      icon: <LayoutDashboard size={20} />,
      label: 'Dashboard'
    },
    {
      icon: <Calendar size={20} />,
      label: 'Bookings'
    },
    {
      icon: <Users size={20} />,
      label: 'Team management'
    },
    {
      icon: <UserCheck size={20} />,
      label: 'Therapist Management'
    },
    {
      icon: <Globe size={20} />,
      label: 'Website Management'
    }
  ];

  return (
    <div className="w-64 h-screen bg-[#F2FBFF] border-r border-gray-200 flex flex-col">
      {/* Logo Section */}
      <Image
            src={logoImage}
            alt="Logo"
            className="w-[85.48px] h-[27px] flex-shrink-0 aspect-[85.48/27] md:w-[170px] md:h-[51px]"
          />

      {/* Navigation Menu */}
      <nav className="flex-1 py-4">
        <div className="space-y-1">
          {menuItems.map((item, index) => (
            <SidebarItem
              key={index}
              icon={item.icon}
              label={item.label}
              isActive={activeItem === item.label}
              onClick={() => setActiveItem(item.label)}
            />
          ))}
        </div>
      </nav>

      {/* Logout Section */}
      <div className="p-4 border-t border-gray-200">
        <SidebarItem
          icon={<LogOut size={20} />}
          label="Log Out"
          onClick={() => {
            console.log('Logout clicked');
          }}
        />
      </div>
    </div>
  );
};

export default SideBar;