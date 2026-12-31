import { provider } from './provider';
import { createI18n } from '@/utils/i18n';

export const auth = createI18n(provider, {
  en: {
    login: 'Sign in',
    'login description': 'Login and start using our bot today',
    login_bn: 'Login with Discord',
    'required title': 'Sign in required',
    'required description':
      'Sign in with Discord to view your private servers and save configuration.',
    'view demo': 'View demo',
    later: 'Later',
  },
  cn: {
    login: '登入控制面板',
    'login description': '登錄並開始使用我們的機器人',
    login_bn: '使用 Discord 登錄',
    'required title': '需要登入',
    'required description': '使用 Discord 登錄以查看您的私人服務器並保存設置。',
    'view demo': '查看示範',
    later: '稍後',
  },
});