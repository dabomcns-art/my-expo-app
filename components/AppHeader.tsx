import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { User, Clock } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '@/context/LanguageContext';
import { supabase } from '@/utils/supabase';
import type { User as SupabaseUser } from '@supabase/supabase-js';

export function AppHeader() {
  const { language, setLanguage } = useLanguage();
  const [user, setUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <SafeAreaView edges={['top']} className="bg-white border-b border-gray-100">
      <View className="flex-row justify-between items-center px-6 py-3">
        <Link href="/" asChild>
          <TouchableOpacity className="flex-row items-center gap-2">
            <View className="w-8 h-8 bg-brand-accent rounded-lg items-center justify-center">
              <Text className="text-white font-bold text-sm">M</Text>
            </View>
            <Text className="font-bold text-xl text-brand-text">MindMap</Text>
          </TouchableOpacity>
        </Link>

        <View className="flex-row items-center gap-3">
          <TouchableOpacity
            onPress={() => setLanguage(language === 'ko' ? 'en' : 'ko')}
            className="px-2 py-1 rounded-lg border border-brand-accent/30"
          >
            <Text className="text-xs font-bold text-brand-text">
              {language === 'ko' ? 'EN' : 'KO'}
            </Text>
          </TouchableOpacity>

          {user ? (
            <View className="flex-row gap-3">
              <Link href="/history" asChild>
                <TouchableOpacity>
                  <Clock size={22} color="#4A4E69" />
                </TouchableOpacity>
              </Link>
              <Link href="/profile" asChild>
                <TouchableOpacity>
                  <User size={22} color="#4A4E69" />
                </TouchableOpacity>
              </Link>
            </View>
          ) : (
            <Link href="/auth" asChild>
              <TouchableOpacity>
                <User size={22} color="#4A4E69" />
              </TouchableOpacity>
            </Link>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
