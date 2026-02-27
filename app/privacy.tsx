import { View, Text, ScrollView } from 'react-native';
import { Shield } from 'lucide-react-native';
import { useLanguage } from '@/context/LanguageContext';
import { AppHeader } from '@/components/AppHeader';
import { AppFooter } from '@/components/AppFooter';

interface SectionProps {
  title: string;
  content: string;
}

function Section({ title, content }: SectionProps) {
  return (
    <View className="bg-brand-soft/30 p-6 rounded-3xl border border-brand-accent/5 mb-6">
      <Text className="text-base font-black text-brand-text mb-3">{title}</Text>
      <Text className="text-sm font-medium text-slate-500 leading-relaxed">{content}</Text>
    </View>
  );
}

export default function Privacy() {
  const { language, t } = useLanguage();

  const sections = language === 'ko' ? [
    { title: '1. 수집하는 개인정보', content: '이메일 주소, MBTI 테스트 결과, 결제 정보(Polar 처리)를 수집합니다. 구글 로그인 시 구글 계정의 이름과 이메일이 수집될 수 있습니다.' },
    { title: '2. 정보 수집 목적', content: '수집된 정보는 서비스 제공, 테스트 결과 저장, 고객 지원, 서비스 개선 목적으로 사용됩니다.' },
    { title: '3. 개인정보의 제공 및 위탁', content: '수집된 정보는 Polar(결제 처리) 및 Supabase(데이터 저장)에 위탁될 수 있습니다. 법적 요구가 있는 경우를 제외하고 제3자에게 제공하지 않습니다.' },
    { title: '4. 보유 기간 및 파기', content: '개인정보는 서비스 이용 기간 동안 보관되며, 회원 탈퇴 또는 삭제 요청 시 즉시 파기됩니다.' },
    { title: '5. 사용자의 권리', content: '이용자는 자신의 개인정보에 대한 열람, 수정, 삭제를 요청할 수 있습니다. 요청은 서비스 내 계정 설정 또는 이메일을 통해 가능합니다.' },
  ] : [
    { title: '1. Information We Collect', content: 'We collect email addresses, MBTI test results, and payment information (processed by Polar). Google login may collect your name and email from your Google account.' },
    { title: '2. Purpose of Collection', content: 'Collected information is used to provide services, save test results, support customers, and improve our service.' },
    { title: '3. Sharing and Delegation', content: 'Information may be shared with Polar (payment processing) and Supabase (data storage). We do not share with third parties except as required by law.' },
    { title: '4. Retention and Deletion', content: 'Personal information is retained during the service period and immediately deleted upon account deletion or deletion request.' },
    { title: '5. User Rights', content: 'Users may request to view, modify, or delete their personal information through account settings or email.' },
  ];

  return (
    <View className="flex-1 bg-white">
      <AppHeader />
      <ScrollView contentContainerStyle={{ padding: 32, paddingBottom: 48 }}>
        <View className="flex-row items-center gap-3 mb-2">
          <View className="p-2.5 bg-brand-soft rounded-xl">
            <Shield size={24} color="#8E94F2" />
          </View>
          <Text className="text-3xl font-black text-brand-text tracking-tighter">{t('footer.privacy')}</Text>
        </View>
        <Text className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1 mb-10">
          {language === 'ko' ? '최종 수정일: 2026년 2월 27일' : 'Last updated: Feb 27, 2026'}
        </Text>

        {sections.map((section, idx) => (
          <Section key={idx} title={section.title} content={section.content} />
        ))}
      </ScrollView>
      <AppFooter />
    </View>
  );
}
