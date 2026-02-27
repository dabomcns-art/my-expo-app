import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { MotiView } from 'moti';
import { CheckCircle } from 'lucide-react-native';
import { useLanguage } from '@/context/LanguageContext';
import { AppHeader } from '@/components/AppHeader';
import { AppFooter } from '@/components/AppFooter';

export default function PaymentSuccess() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <View className="flex-1 bg-white">
      <AppHeader />
      <View className="flex-1 items-center justify-center px-8">
      <MotiView
        from={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 15 }}
        style={{ alignItems: 'center' }}
      >
        <View className="w-32 h-32 bg-green-50 rounded-full items-center justify-center mb-8">
          <CheckCircle size={64} color="#10b981" />
        </View>

        <Text className="text-3xl font-black text-brand-text tracking-tighter text-center mb-4">
          {t('success.title')}
        </Text>
        <Text className="text-sm font-bold text-slate-400 text-center mb-12 leading-relaxed">
          {t('success.desc')}
        </Text>

        <TouchableOpacity
          onPress={() => router.replace('/')}
          className="px-10 py-5 bg-brand-accent rounded-3xl shadow-lg"
        >
          <Text className="text-white font-black text-lg uppercase tracking-tight">
            {t('common.home')}
          </Text>
        </TouchableOpacity>
      </MotiView>
      </View>
      <AppFooter />
    </View>
  );
}
