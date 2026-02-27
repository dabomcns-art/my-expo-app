import { View, Text, ScrollView } from 'react-native';
import { RotateCcw } from 'lucide-react-native';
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

export default function Refund() {
  const { language, t } = useLanguage();

  const sections = language === 'ko' ? [
    { title: '1. 디지털 콘텐츠 환불', content: '디지털 콘텐츠(AI 분석 리포트)는 구매 후 즉시 제공되므로, 콘텐츠를 확인한 이후에는 환불이 어렵습니다. 단, 콘텐츠 제공 전 또는 기술적 오류가 있는 경우 환불이 가능합니다.' },
    { title: '2. 환불 불가 사유', content: '구매한 리포트를 이미 열람한 경우, 단순 변심에 의한 경우, 서비스 이용 방법을 알지 못해 이용하지 않은 경우에는 환불이 제한될 수 있습니다.' },
    { title: '3. 결제 오류 시 처리', content: '결제 오류나 중복 결제가 발생한 경우 즉시 전액 환불해 드립니다. 결제 오류는 고객 지원 이메일로 신고해 주세요.' },
    { title: '4. 문의 방법', content: '환불 문의는 이메일(support@cyj-studio.com)을 통해 접수하실 수 있으며, 영업일 기준 1-2일 내에 답변해 드립니다.' },
  ] : [
    { title: '1. Digital Content Refunds', content: 'Digital content (AI analysis reports) is provided immediately upon purchase, so refunds are difficult after viewing the content. However, refunds are possible before content delivery or in case of technical errors.' },
    { title: '2. Non-refundable Cases', content: 'Refunds may be restricted if you have already viewed the purchased report, changed your mind, or did not use the service due to unfamiliarity.' },
    { title: '3. Payment Errors', content: 'In case of payment errors or duplicate charges, we will provide a full refund immediately. Please report payment errors to our customer support email.' },
    { title: '4. Contact', content: 'Refund inquiries can be submitted via email (support@cyj-studio.com) and will be answered within 1-2 business days.' },
  ];

  return (
    <View className="flex-1 bg-white">
      <AppHeader />
      <ScrollView contentContainerStyle={{ padding: 32, paddingBottom: 48 }}>
        <View className="flex-row items-center gap-3 mb-2">
          <View className="p-2.5 bg-brand-soft rounded-xl">
            <RotateCcw size={24} color="#8E94F2" />
          </View>
          <Text className="text-3xl font-black text-brand-text tracking-tighter">{t('footer.refund')}</Text>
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
