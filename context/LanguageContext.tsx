import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Language = 'ko' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Record<Language, string>> = {
  'app.title': { ko: 'CYJ Studio', en: 'CYJ Studio' },
  'nav.history': { ko: '기록', en: 'History' },
  'nav.profile': { ko: '마이페이지', en: 'Profile' },
  'nav.login': { ko: '로그인', en: 'Login' },
  'footer.terms': { ko: '이용약관', en: 'Terms' },
  'footer.refund': { ko: '환불규정', en: 'Refund' },
  'footer.privacy': { ko: '개인정보처리방침', en: 'Privacy' },
  'common.back': { ko: '뒤로 가기', en: 'Back' },
  'common.home': { ko: '홈으로', en: 'Go Home' },

  'home.title': { ko: '나의 MBTI는?', en: 'What is my MBTI?' },
  'home.desc': { ko: '간단한 테스트를 통해 나의 숨겨진 성향과\n나에게 꼭 맞는 찰떡 유형을 알아보세요.', en: 'Discover your hidden tendencies and\nthe perfect match for you through a simple test.' },
  'home.start': { ko: '테스트 시작하기', en: 'Start Test' },

  'test.progress': { ko: '테스트 진행 중...', en: 'Test in progress...' },

  'result.label': { ko: '당신의 결과는', en: 'Your result is' },
  'result.traits': { ko: '특징', en: 'Traits' },
  'result.goodMatch': { ko: '최고의 궁합', en: 'Best Match' },
  'result.badMatch': { ko: '최악의 궁합', en: 'Worst Match' },
  'result.share': { ko: '결과 공유하기', en: 'Share Result' },
  'result.restart': { ko: '테스트 다시하기', en: 'Restart Test' },
  'result.premium': { ko: '💎 프리미엄 상세 분석 리포트 구매', en: '💎 Buy Premium Detailed Analysis Report' },
  'result.loading_payment': { ko: '결제 페이지 이동 중...', en: 'Moving to payment page...' },
  'result.share_success': { ko: '결과 링크가 복사되었습니다!', en: 'Result link copied!' },

  'profile.title': { ko: '마이페이지', en: 'My Profile' },
  'profile.desc': { ko: '계정 정보 및 설정을 관리하세요.', en: 'Manage your account info and settings.' },
  'profile.joined': { ko: '가입일', en: 'Joined' },
  'profile.settings': { ko: '계정 설정', en: 'Account Settings' },
  'profile.reset_password': { ko: '비밀번호 재설정', en: 'Reset Password' },
  'profile.logout': { ko: '로그아웃', en: 'Logout' },
  'profile.danger_zone': { ko: '위험 영역', en: 'Danger Zone' },
  'profile.delete_account': { ko: '회원 탈퇴', en: 'Delete Account' },
  'profile.delete_confirm': { ko: '정말로 회원 탈퇴하시겠습니까? 모든 데이터가 영구적으로 삭제됩니다.', en: 'Are you sure you want to delete your account? All data will be permanently deleted.' },
  'profile.reset_email_sent': { ko: '비밀번호 재설정 이메일이 발송되었습니다.', en: 'Password reset email has been sent.' },
  'profile.delete_success': { ko: '그동안 이용해주셔서 감사합니다.', en: 'Thank you for using our service.' },

  'history.title': { ko: '테스트 기록', en: 'Test History' },
  'history.desc': { ko: '이전 테스트 결과들을 확인하세요.', en: 'Check your previous test results.' },
  'history.empty': { ko: '아직 테스트 기록이 없습니다.', en: 'No test history yet.' },
  'history.start_now': { ko: '지금 바로 테스트 해보기', en: 'Start test now' },

  'auth.login_title': { ko: '반가워요! 👋', en: 'Welcome Back! 👋' },
  'auth.signup_title': { ko: '새로운 시작! ✨', en: 'New Beginning! ✨' },
  'auth.login_desc': { ko: '로그인하고 서비스를 이용해보세요.', en: 'Sign in to use the service.' },
  'auth.signup_desc': { ko: '회원가입하고 나만의 보고서를 관리하세요.', en: 'Sign up and manage your own reports.' },
  'auth.email': { ko: '이메일', en: 'Email' },
  'auth.password': { ko: '비밀번호', en: 'Password' },
  'auth.or': { ko: '또는', en: 'or' },
  'auth.google': { ko: '구글로 계속하기', en: 'Continue with Google' },
  'auth.no_account': { ko: '아직 계정이 없으신가요?', en: "Don't have an account yet?" },
  'auth.has_account': { ko: '이미 계정이 있으신가요?', en: 'Already have an account?' },
  'auth.signin': { ko: '로그인', en: 'Sign In' },
  'auth.signup': { ko: '회원가입', en: 'Sign Up' },
  'auth.signup_confirm': { ko: '회원가입 확인 메일을 확인해주세요!', en: 'Please check your email for confirmation!' },
  'auth.google_error': { ko: '구글 로그인 중 오류가 발생했습니다.', en: 'An error occurred during Google sign-in.' },
  'auth.auth_error': { ko: '인증 오류가 발생했습니다.', en: 'An authentication error occurred.' },

  'success.title': { ko: '결제가 완료되었습니다!', en: 'Payment Complete!' },
  'success.desc': { ko: '프리미엄 리포트 구매를 감사드립니다.\n곧 상세 분석 리포트를 확인하실 수 있습니다.', en: 'Thank you for purchasing the premium report.\nYou will be able to check the detailed analysis report soon.' },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('ko');

  useEffect(() => {
    AsyncStorage.getItem('app_lang').then(saved => {
      if (saved) setLanguageState(saved as Language);
    });
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    AsyncStorage.setItem('app_lang', lang);
  };

  const t = (key: string): string => translations[key]?.[language] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
