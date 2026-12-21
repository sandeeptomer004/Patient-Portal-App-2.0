import React from 'react';

export function SpecialtySvgIcon({ id }: { id: string }) {
  switch (id) {
    case 'cardiology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M16 26.5L6.2 16.7C3.3 13.8 3.3 9.2 6.2 6.3C9.1 3.4 13.7 3.4 16.6 6.3L16 6.9L15.4 6.3C18.3 3.4 22.9 3.4 25.8 6.3C28.7 9.2 28.7 13.8 25.8 16.7L16 26.5Z"
            fill="#FFE4E6"
            stroke="#E11D48"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M8 15.5H12L14 10.5L18 20.5L20 15.5H24"
            stroke="#BE123C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'neurology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M12 9C9.8 9 8 10.8 8 13C8 14.1 8.4 15 9.1 15.7C8.4 16.4 8 17.3 8 18.5C8 20.7 9.8 22.5 12 22.5C12.5 22.5 13 22.4 13.5 22.2C14.2 23.9 15.9 25 18 25C20.8 25 23 22.8 23 20C23 19.3 22.8 18.6 22.5 18C23.4 17.2 24 16.2 24 15C24 12.8 22.2 11 20 11C19.7 11 19.4 11 19.1 11.1C18.3 9.8 16.8 9 15 9H12Z"
            fill="#F3E8FF"
            stroke="#7E22CE"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="15" r="2" fill="#9333EA" stroke="none" />
          <circle cx="19" cy="17" r="2" fill="#9333EA" stroke="none" />
          <path
            d="M13 15L19 17M14 11L18 13"
            stroke="#7E22CE"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="2 2"
          />
        </svg>
      );
    case 'orthopaedics':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M9.5 7.5C8.1 6.1 5.9 6.1 4.5 7.5C3.1 8.9 3.1 11.1 4.5 12.5C5.2 13.2 6.1 13.5 7 13.5L18.5 25C18.5 25.9 18.8 26.8 19.5 27.5C20.9 28.9 23.1 28.9 24.5 27.5C25.9 26.1 25.9 23.9 24.5 22.5C23.8 21.8 22.9 21.5 22 21.5L10.5 10C10.5 9.1 10.2 8.2 9.5 7.5Z"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M23 7.5L25 9.5M24 6L24 11M21.5 8.5L26.5 8.5"
            stroke="#0284C7"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'paediatrics':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <circle cx="16" cy="16" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.75" />
          <circle cx="12.5" cy="14.5" r="1.5" fill="#B45309" stroke="none" />
          <circle cx="19.5" cy="14.5" r="1.5" fill="#B45309" stroke="none" />
          <path d="M13 18.5C14 20 18 20 19 18.5" stroke="#D97706" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M16 6C16 4.5 17 4 18 4" stroke="#D97706" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M10 16.5C9 16.5 8.5 17.5 9 18.5" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M22 16.5C23 16.5 23.5 17.5 23 18.5" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'gastroenterology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M16 4V9C16 11.5 13 13 11 15C8.5 17.5 8 20.5 9.5 23C11 25.5 14.5 26.5 18 25C21.5 23.5 23 20 22 16C21.2 13 19 11 19 8"
            stroke="#059669"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 17C12 19 14.5 21 17 21C19 21 20 19 19.5 17"
            fill="#D1FAE5"
            stroke="#10B981"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'dermatology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M16 5C11 11 7 15.5 7 19.5C7 24.5 11 27.5 16 27.5C21 27.5 25 24.5 25 19.5C25 15.5 21 11 16 5Z"
            fill="#FCE7F3"
            stroke="#DB2777"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="20" r="3.5" stroke="#BE185D" strokeWidth="1.5" strokeDasharray="2 2" />
          <path d="M13 13.5L14.5 15M17.5 12L19 13.5" stroke="#DB2777" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'oncology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M13 6C13 6 10 10 11.5 14C12.5 16.5 15 19.5 20.5 26M19 6C19 6 22 10 20.5 14C19.5 16.5 17 19.5 11.5 26"
            stroke="#6D28D9"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M13 6C14 4.5 18 4.5 19 6" stroke="#6D28D9" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="16" cy="11" r="2" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.5" />
        </svg>
      );
    case 'nephrology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M8 12C8 7.5 11.5 6 15 9C16.5 10.5 16.5 14.5 14.5 17C12.5 19.5 8 18 8 12Z"
            fill="#CCFBF1"
            stroke="#0D9488"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M24 12C24 7.5 20.5 6 17 9C15.5 10.5 15.5 14.5 17.5 17C19.5 19.5 24 18 24 12Z"
            fill="#CCFBF1"
            stroke="#0D9488"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M14.5 17C15 20 15.5 25 16 26.5" stroke="#0F766E" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M17.5 17C17 20 16.5 25 16 26.5" stroke="#0F766E" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'ent':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M11 14C11 8.5 15 6 18.5 6C22 6 24 9 24 13C24 18 20 19 19.5 22C19 25 16.5 26.5 14.5 25C12.5 23.5 13.5 21 15 20C17 19 18 16.5 18 13C18 10 16.5 8.5 15 8.5C13 8.5 11 10.5 11 14Z"
            fill="#FFEDD5"
            stroke="#EA580C"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M7 11C8.5 12.5 8.5 15.5 7 17M5 8.5C7.5 11 7.5 17 5 19.5" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'ophthalmology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M3.5 16C6.5 9.5 11 6.5 16 6.5C21 6.5 25.5 9.5 28.5 16C25.5 22.5 21 25.5 16 25.5C11 25.5 6.5 22.5 3.5 16Z"
            fill="#CFFAFE"
            stroke="#0891B2"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="5.5" stroke="#0E7490" strokeWidth="1.75" />
          <circle cx="16" cy="16" r="2.5" fill="#0891B2" stroke="none" />
          <circle cx="17.5" cy="14.5" r="1" fill="#FFFFFF" stroke="none" />
        </svg>
      );
    case 'gynaecology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <circle cx="16" cy="12" r="6.5" fill="#FFE4E6" stroke="#E11D48" strokeWidth="1.75" />
          <path d="M16 18.5V27M12.5 23H19.5" stroke="#BE123C" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 8C14.5 9.5 14.5 12 16 13.5C17.5 12 17.5 9.5 16 8Z" fill="#FB7185" stroke="none" />
        </svg>
      );
    case 'pulmonology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path d="M16 5V13M16 13L12 16M16 13L20 16" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M14 14.5C11 14.5 7 17 6.5 21C6 25 9.5 27 12 26.5C14 26 14.5 23 14.5 19V14.5"
            fill="#DBEAFE"
            stroke="#2563EB"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M18 14.5C21 14.5 25 17 25.5 21C26 25 22.5 27 20 26.5C18 26 17.5 23 17.5 19V14.5"
            fill="#DBEAFE"
            stroke="#2563EB"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'endocrinology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M11 9C8.5 9 7 11.5 7 15C7 19.5 9.5 24 13 24C15.5 24 16 21 16 18C16 21 16.5 24 19 24C22.5 24 25 19.5 25 15C25 11.5 23.5 9 21 9C18.5 9 17.5 12 16 14C14.5 12 13.5 9 11 9Z"
            fill="#ECFCCB"
            stroke="#65A30D"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="8" r="1.75" fill="#4D7C0F" stroke="none" />
          <circle cx="16" cy="26.5" r="1.5" fill="#4D7C0F" stroke="none" />
        </svg>
      );
    case 'general-surgery':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <rect x="5" y="11" width="22" height="15" rx="3" fill="#F1F5F9" stroke="#475569" strokeWidth="1.75" />
          <path d="M11 11V8C11 6.89543 11.8954 6 13 6H19C20.1046 6 21 6.89543 21 8V11" stroke="#475569" strokeWidth="1.75" />
          <path d="M16 15V21M13 18H19" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'urology':
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M16 5C16 5 8 13.5 8 19C8 23.4 11.6 27 16 27C20.4 27 24 23.4 24 19C24 13.5 16 5 16 5Z"
            fill="#E0E7FF"
            stroke="#4F46E5"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M12.5 18C12.5 16 14 13.5 16 11" stroke="#4338CA" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="16" cy="21" r="2" fill="#6366F1" stroke="none" />
        </svg>
      );
    case 'psychiatry':
    default:
      return (
        <svg className="w-7 h-7" viewBox="0 0 32 32" fill="none" stroke="currentColor">
          <path
            d="M19 6C15 6 12 8.5 12 12C12 13.5 12.5 14.8 13.5 16C12.5 17 11 19 11 21C11 23 12 25 14 26H20C22.5 26 24 24 24 21C24 19 23 18 22 17C23.5 15.5 24 14 24 12C24 8.5 21.5 6 19 6Z"
            fill="#FFEDD5"
            stroke="#C2410C"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="13" r="2.5" stroke="#EA580C" strokeWidth="1.5" strokeDasharray="2 2" />
          <path d="M18 10V11M20.5 13H19.5M18 15V16M15.5 13H16.5" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}
