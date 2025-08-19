import { Plus, Edit3, Briefcase, Phone, Mail, Link } from "lucide-react";
import Dollar from '../../assets/dollar icon.png';
import appIcon from '../../assets/app icon.png'

export default function LeadInfoCard() {
  return (
    <div className="w-full h-full bg-white p-2 rounded-3xl shadow-md">
      {/* Header */}
      <div className="flex items-center flex-wrap gap-5">
        <div className="flex items-center gap-2">
          <img src={Dollar} alt="Dollar Icon" className="w-10 h-10" />
          <span className="text-l font-semibold text-font">
            Lead Information
          </span>
        </div>
        <div className="flex justify-end items-center gap-1">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-transparent border border-gray-300 cursor-pointer">
            <Plus className="w-4 h-4 text-font" />
          </div>
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-transparent border border-gray-300 cursor-pointer">
            <Edit3 className="w-4 h-4 text-font" />
          </div>
        </div>
      </div>

      {/* Job Title */}
      <div className="flex items-center gap-3 mt-3">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 border border-gray-100">
          <Briefcase className="w-4 h-4 text-font" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Job Title</p>
          <p className="text-sm text-font font-medium">Administrative Assistant</p>
        </div>
      </div>

      {/* Phone */}
      <div className="flex items-center gap-3 mt-3">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 border border-gray-100">
          <Phone className="w-4 h-4 text-font" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Phone</p>
          <p className="text-sm text-font font-medium">+1 705 555-1207</p>
        </div>
      </div>

      {/* Email */}
      <div className="flex items-center gap-3 mt-3">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 border border-gray-100">
          <Mail className="w-4 h-4 text-font" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Email</p>
          <p className="text-sm text-font font-medium">mbraswell@ominex.com</p>
        </div>
      </div>

      {/* Source */}
      <div className="flex items-center gap-3 mt-1">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 border border-gray-100">
          <Link className="w-4 h-4 text-font" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Source</p>
          <img src={appIcon} alt="DApp Icon" className="w-[130px] h-auto"></img>
        </div>
      </div>
    </div>
  );
}
