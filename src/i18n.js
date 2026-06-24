import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "Dashboard": "Dashboard",
      "Users": "Users",
      "Roles": "Roles",
      "Permissions": "Permissions",
      "Daily Financial Overview": "Daily Financial Overview",
      "Total Users": "Total Users",
      "Total Expenses": "Total Expenses",
      "Office Revenue": "Office Revenue",
      "Business Summary": "Business Summary",
      "Welcome Business Summary": "Welcome to the business income summary",
      "Real-time Info": "Real-time Info",
      "Active Users": "Active Users",
      "Operating Expenses": "Operating Expenses",
      "Total Income": "Total Income",
      "Expenses vs Revenue": "Comparison between Daily Expenses and Office Collections",
      "Income": "Income",
      "Outcome": "Outcome",
      "My Profile": "My Profile",
      "Logout": "Logout",
      "Settings": "Settings",
      "Language": "Language",
      "Select Language": "Select Language",
      "Notifications": "Notifications",
      "Matumizi": "Expenses",
      "Mapato": "Income Uploads",
      "Ripoti": "Reports Archive",
      "System Settings": "System Settings",
      "Adjust preferences": "Adjust your system and language preferences",
      "English": "English",
      "Swahili": "Swahili",
      "Save Preferences": "Save Preferences",
      "Preferences saved": "Preferences saved successfully!"
    }
  },
  sw: {
    translation: {
      "Dashboard": "Nyumbani",
      "Users": "Watumiaji",
      "Roles": "Nafasi",
      "Permissions": "Ruhusa",
      "Daily Financial Overview": "Ufupisho wa Biashara",
      "Total Users": "Watumiaji Wote",
      "Total Expenses": "Jumla ya Matumizi",
      "Office Revenue": "Mapato ya Ofisi",
      "Business Summary": "Ufupisho wa Biashara",
      "Welcome Business Summary": "Karibu kwenye ufupisho wa Mapato ya Biashara",
      "Real-time Info": "Taarifa Halisia",
      "Active Users": "Watumiaji Walio Active",
      "Operating Expenses": "Matumizi ya Uendeshaji",
      "Total Income": "Mapato Yote",
      "Expenses vs Revenue": "Ulinganifu kati ya Matumizi ya Kila Siku na Makusanyo ya Ofisi",
      "Income": "Mapato",
      "Outcome": "Matumizi",
      "My Profile": "Wasifu Wangu",
      "Logout": "Ondoka",
      "Settings": "Mipangilio",
      "Language": "Lugha",
      "Select Language": "Chagua Lugha",
      "Notifications": "Taarifa",
      "Matumizi": "Matumizi",
      "Mapato": "Mapato",
      "Ripoti": "Ripoti",
      "System Settings": "Mipangilio ya Mfumo",
      "Adjust preferences": "Marekebisho ya mfumo na lugha yako",
      "English": "Kiingereza",
      "Swahili": "Kiswahili",
      "Save Preferences": "Hifadhi Mipangilio",
      "Preferences saved": "Mipangilio imehifadhiwa kikamilifu!"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'sw', // Default language from localStorage or Swahili
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // React already escapes values
    }
  });

export default i18n;
