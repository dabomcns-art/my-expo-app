import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ScrollText } from 'lucide-react-native';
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

export default function Terms() {
  const { language, t } = useLanguage();

  const sections = language === 'ko' ? [
    { title: '제 1 조 (목적)', content: '본 약관은 CYJ Studio(이하 "회사")가 제공하는 MBTI 테스트 및 심리 분석 서비스(이하 "서비스")의 이용 조건 및 절차에 관한 사항을 규정함을 목적으로 합니다.' },
    { title: '제 2 조 (서비스의 내용)', content: '회사는 MBTI 성격 유형 진단 테스트 및 성격 분석 리포트 서비스를 제공합니다. 기본 테스트는 무료로 제공되며, 상세 AI 분석 리포트는 유료로 제공됩니다.' },
    { title: '제 3 조 (유료 서비스 및 결제)', content: '유료 서비스 이용 시 회사가 정한 요금을 지불해야 합니다. 결제는 Polar 결제 시스템을 통해 이루어지며, 결제 정보는 안전하게 처리됩니다.' },
    { title: '제 4 조 (이용자의 의무)', content: '이용자는 서비스 이용 시 관련 법령과 본 약관의 규정을 준수해야 합니다. 이용자는 타인의 개인정보를 도용하거나 허위 정보를 제공해서는 안 됩니다.' },
    { title: '제 5 조 (면책 사항)', content: '회사는 서비스의 MBTI 분석 결과가 심리학적 진단 도구가 아님을 명시합니다. 본 서비스는 오락 및 자기 탐색 목적으로만 제공됩니다.' },
  ] : [
    { title: 'Article 1 (Purpose)', content: 'These Terms govern the use of MBTI test and psychological analysis services ("Service") provided by CYJ Studio ("Company").' },
    { title: 'Article 2 (Service Content)', content: 'The Company provides MBTI personality type assessment and analysis report services. Basic tests are free, while detailed AI analysis reports are paid services.' },
    { title: 'Article 3 (Paid Services and Payment)', content: 'Users must pay the fee set by the Company when using paid services. Payment is processed through the Polar payment system.' },
    { title: 'Article 4 (User Obligations)', content: 'Users must comply with relevant laws and these Terms when using the Service. Users must not steal others\' personal information or provide false information.' },
    { title: 'Article 5 (Disclaimer)', content: 'The Company clarifies that MBTI analysis results are not psychological diagnostic tools. This service is provided for entertainment and self-exploration purposes only.' },
  ];

  return (
    <View className="flex-1 bg-white">
      <AppHeader />
      <ScrollView contentContainerStyle={{ padding: 32, paddingBottom: 48 }}>
        <View className="flex-row items-center gap-3 mb-2">
          <View className="p-2.5 bg-brand-soft rounded-xl">
            <ScrollText size={24} color="#8E94F2" />
          </View>
          <Text className="text-3xl font-black text-brand-text tracking-tighter">{t('footer.terms')}</Text>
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
