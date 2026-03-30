interface LocalizedValue {
  ar: string;
  en: string;
}

type SettingType = 'text' | 'textarea' | 'number' | 'email' | 'url';

type SettingGroup = 'general' | 'contact' | 'social';

export interface SiteSetting {
  id: number;
  key: string;
  value: LocalizedValue;
  type: SettingType;
  group: SettingGroup;
  updated_at: string;
}