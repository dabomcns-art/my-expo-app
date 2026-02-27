import { View, Text, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '@/context/LanguageContext';

export function AppFooter() {
  const { t } = useLanguage();

  return (
    <SafeAreaView edges={['bottom']} className="bg-white border-t border-gray-100">
      <View className="flex-row justify-center items-center gap-4 py-3 px-6">
        <Text className="text-xs text-gray-400">© 2025 CYJ Studio</Text>
        <Link href="/terms" asChild>
          <TouchableOpacity>
            <Text className="text-xs text-gray-400">{t('footer.terms')}</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/refund" asChild>
          <TouchableOpacity>
            <Text className="text-xs text-gray-400">{t('footer.refund')}</Text>
          </TouchableOpacity>
        </Link>
        <Link href="/privacy" asChild>
          <TouchableOpacity>
            <Text className="text-xs text-gray-400">{t('footer.privacy')}</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}
