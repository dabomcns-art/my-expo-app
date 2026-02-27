import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { MotiView } from 'moti';
import { useLanguage } from '@/context/LanguageContext';
import { AppHeader } from '@/components/AppHeader';
import { AppFooter } from '@/components/AppFooter';

export default function Home() {
  const { t, language } = useLanguage();

  return (
    <View className="flex-1 bg-brand-mint">
      <AppHeader />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 48 }}
      >
        <MotiView
          from={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'timing', duration: 500 }}
          style={{ alignItems: 'center', width: '100%', maxWidth: 448 }}
        >
          <View className="mb-8 w-48 h-48 bg-white rounded-full shadow-2xl items-center justify-center border-4 border-white">
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEaq5RWcmrTCdbPqv5DA4ZKL1kw_rzBP_ETBe5CKT-k70YBAFv4oE8TcL0UoKtxP_2Gjl1cqB_Afe7k1OmmrC09MkTjjccPCfuHIqnfvgzcJWxu6JvPHo4bx5t1WfTb1zrK0rj66_ABVeY_fmxpUPTtbqOhL3A6IFNIvbVnAx1jCHeeNOix4xIatXOc8QphhCwzb4NidETS_z1nI-BhydmDjiqLDgTveCW5EducMGc7M4IrsDl_8c_ZaUIx-D6bicfthgqcBjSvv5r' }}
              className="w-full h-full rounded-full"
              resizeMode="cover"
            />
          </View>

          <Text className="text-4xl font-bold text-center mb-4 text-brand-text">
            {language === 'ko' ? (
              '나의 진짜 모습 찾기'
            ) : (
              'Discover Your True Self'
            )}
          </Text>
          <Text className="text-lg text-center mb-10 text-brand-text" style={{ opacity: 0.8 }}>
            {t('home.desc')}
          </Text>

          <Link href="/test" asChild>
            <TouchableOpacity className="w-full bg-brand-accent py-5 px-8 rounded-3xl items-center shadow-lg">
              <Text className="text-white font-bold text-xl">{t('home.start')}</Text>
            </TouchableOpacity>
          </Link>
          <Text className="text-xs text-brand-text mt-3 italic" style={{ opacity: 0.6 }}>
            {language === 'ko' ? '5분도 걸리지 않아요' : 'takes less than 5 minutes'}
          </Text>

          <View className="mt-16 flex-row justify-around w-full">
            {[
              { emoji: '⚡', label: language === 'ko' ? '빠름' : 'Fast' },
              { emoji: '🎯', label: language === 'ko' ? '정확함' : 'Accurate' },
              { emoji: '🔐', label: language === 'ko' ? '프라이빗' : 'Private' },
            ].map((item) => (
              <View key={item.label} className="items-center gap-2">
                <View className="w-12 h-12 bg-white/80 rounded-2xl items-center justify-center shadow-sm">
                  <Text className="text-2xl">{item.emoji}</Text>
                </View>
                <Text className="text-xs font-black uppercase tracking-wider text-brand-text" style={{ opacity: 0.6 }}>
                  {item.label}
                </Text>
              </View>
            ))}
          </View>
        </MotiView>
      </ScrollView>
      <AppFooter />
    </View>
  );
}
