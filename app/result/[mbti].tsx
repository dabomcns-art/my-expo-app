import { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Alert, Linking, Share } from 'react-native';
import { useLocalSearchParams, useRouter, Link } from 'expo-router';
import { MotiView } from 'moti';
import { Share2, RefreshCw, CreditCard, Sparkles, Heart, Zap, Lightbulb } from 'lucide-react-native';
import { mbtiResults } from '@/data/results';
import { supabase } from '@/utils/supabase';
import { useLanguage } from '@/context/LanguageContext';
import { AppHeader } from '@/components/AppHeader';
import { AppFooter } from '@/components/AppFooter';

const mbtiThemes: Record<string, { light: string; accent: string; dark: string; secondary: string }> = {
  ENFP: { light: '#fdf2f8', accent: '#ec4899', dark: '#9d174d', secondary: '#fb7185' },
  ENTP: { light: '#f5f3ff', accent: '#8b5cf6', dark: '#4c1d95', secondary: '#a78bfa' },
  INFJ: { light: '#f0fdf4', accent: '#10b981', dark: '#064e3b', secondary: '#34d399' },
  INTJ: { light: '#f8fafc', accent: '#64748b', dark: '#0f172a', secondary: '#94a3b8' },
  DEFAULT: { light: '#f0f9ff', accent: '#0ea5e9', dark: '#0c4a6e', secondary: '#38bdf8' },
};

const mbtiIcons: Record<string, typeof Sparkles> = {
  ENFP: Sparkles, ENTP: Lightbulb, INFJ: Heart, INTJ: Zap,
};

export default function Result() {
  const { mbti } = useLocalSearchParams<{ mbti: string }>();
  const router = useRouter();
  const { language, t } = useLanguage();
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mbtiKey = mbti?.toUpperCase() || '';
  const result = mbtiResults[mbtiKey];
  const theme = mbtiThemes[mbtiKey] || mbtiThemes.DEFAULT;
  const ResultIcon = mbtiIcons[mbtiKey] || Sparkles;

  useEffect(() => {
    if (!result) {
      router.replace('/');
      return;
    }
    const saveResult = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        await supabase.from('test_results').insert([
          { user_id: session.user.id, mbti: result.mbti, title: result.title.ko }
        ]);
      }
    };
    saveResult();
  }, [result]);

  if (!result) return null;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `나의 MBTI 결과: ${result.mbti} - ${result.title[language]}\nhttps://cyj-studio.pages.dev/result/${result.mbti}`,
        title: `MBTI 결과: ${result.mbti}`,
      });
    } catch {
      Alert.alert(t('result.share_success'));
    }
  };

  const handlePremiumCheckout = async () => {
    setPaymentLoading(true);
    setError(null);
    try {
      const response = await fetch('https://cyj-studio.pages.dev/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: '00cb0bda-9bc5-4ecb-877b-083b2f4681b7' }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Checkout failed');
      if (data.url) await Linking.openURL(data.url);
      else throw new Error('No checkout URL');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error processing payment');
    } finally {
      setPaymentLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.light }}>
      <AppHeader />
      <ScrollView contentContainerStyle={{ alignItems: 'center', paddingHorizontal: 32, paddingVertical: 48 }}>
        {/* Header */}
        <MotiView from={{ opacity: 0, translateY: -10 }} animate={{ opacity: 1, translateY: 0 }} style={{ alignItems: 'center', marginBottom: 40 }}>
          <Text className="text-xs font-black tracking-widest uppercase mb-3" style={{ color: theme.accent }}>
            {t('result.label')}
          </Text>
          <Text className="text-6xl font-black tracking-tighter mb-2" style={{ color: theme.dark }}>
            {result.mbti}
          </Text>
          <Text className="text-2xl font-bold italic" style={{ color: theme.secondary }}>
            {result.title[language]}
          </Text>
        </MotiView>

        {/* Avatar */}
        <MotiView
          from={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', delay: 300 }}
          style={{ marginBottom: 48, position: 'relative' }}
        >
          <View className="w-64 h-64 bg-white rounded-full shadow-2xl items-center justify-center overflow-hidden"
            style={{ borderWidth: 6, borderColor: theme.accent }}>
            <Image source={{ uri: result.image }} className="w-full h-full" resizeMode="cover" />
          </View>
          <View className="absolute -bottom-2 -right-2 w-16 h-16 bg-white rounded-2xl shadow-xl items-center justify-center"
            style={{ borderWidth: 4, borderColor: theme.light }}>
            <ResultIcon size={28} color={theme.accent} />
          </View>
        </MotiView>

        {/* Traits Card */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', delay: 400 }}
          className="w-full bg-white rounded-[2.5rem] p-8 shadow-xl mb-10"
        >
          <Text className="text-sm font-black uppercase tracking-widest mb-6 pb-4 border-b border-gray-100"
            style={{ color: theme.dark }}>
            {language === 'ko' ? '주요 성격 특징' : 'Key Personality Traits'}
          </Text>

          {result.traits.map((trait, idx) => (
            <View key={idx} className="flex-row items-center gap-4 mb-6">
              <View className="p-2.5 rounded-2xl" style={{ backgroundColor: theme.light }}>
                <ResultIcon size={20} color={theme.accent} />
              </View>
              <View>
                <Text className="font-black text-sm text-slate-800 uppercase tracking-tight">{trait[language]}</Text>
                <Text className="text-xs text-slate-400 font-bold italic mt-0.5">
                  {language === 'ko' ? '당신만의 특별한 강점입니다.' : 'One of your unique strengths.'}
                </Text>
              </View>
            </View>
          ))}

          <View className="p-5 bg-slate-50 rounded-3xl border border-gray-100">
            <Text className="text-sm leading-relaxed text-slate-600 font-medium italic">
              {result.description[language]}
            </Text>
          </View>
        </MotiView>

        {/* Match Info */}
        <View className="flex-row gap-4 w-full mb-10">
          <View className="flex-1 bg-green-50 p-5 rounded-3xl border border-green-100 items-center">
            <Text className="text-xs text-green-600 font-black uppercase tracking-widest mb-2">{t('result.goodMatch')}</Text>
            <Text className="text-xl font-black text-green-800 tracking-tighter">{result.goodMatch}</Text>
          </View>
          <View className="flex-1 bg-red-50 p-5 rounded-3xl border border-red-100 items-center">
            <Text className="text-xs text-red-500 font-black uppercase tracking-widest mb-2">{t('result.badMatch')}</Text>
            <Text className="text-xl font-black text-red-800 tracking-tighter">{result.badMatch}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="w-full gap-4">
          <TouchableOpacity
            onPress={handlePremiumCheckout}
            disabled={paymentLoading}
            className="w-full py-5 px-8 rounded-3xl items-center justify-center flex-row gap-3"
            style={{ backgroundColor: theme.accent, opacity: paymentLoading ? 0.7 : 1 }}
          >
            {paymentLoading ? (
              <RefreshCw size={24} color="white" />
            ) : (
              <CreditCard size={24} color="white" />
            )}
            <Text className="text-white font-black text-lg uppercase tracking-tight">{t('result.premium')}</Text>
          </TouchableOpacity>

          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={handleShare}
              className="flex-1 flex-row items-center justify-center gap-2 py-4 bg-white border-2 border-slate-100 rounded-2xl"
            >
              <Share2 size={16} color="#475569" />
              <Text className="text-xs font-bold text-slate-600">{t('result.share')}</Text>
            </TouchableOpacity>

            <Link href="/" asChild>
              <TouchableOpacity className="flex-1 flex-row items-center justify-center gap-2 py-4 bg-white border-2 border-slate-100 rounded-2xl">
                <RefreshCw size={16} color="#475569" />
                <Text className="text-xs font-bold text-slate-600">{t('result.restart')}</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {error && (
          <View className="mt-6 p-4 bg-red-50 rounded-2xl border border-red-100 w-full">
            <Text className="text-xs font-bold text-red-600 text-center">{error}</Text>
          </View>
        )}
      </ScrollView>
      <AppFooter />
    </View>
  );
}
