import { useEffect, useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert, ActivityIndicator } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { Clock, ChevronRight, Trash2, Calendar } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '@/utils/supabase';
import { useLanguage } from '@/context/LanguageContext';
import { AppHeader } from '@/components/AppHeader';
import { AppFooter } from '@/components/AppFooter';

interface TestHistory {
  id: string;
  mbti: string;
  title: string;
  created_at: string;
}

export default function History() {
  const [history, setHistory] = useState<TestHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { t, language } = useLanguage();

  const fetchHistory = useCallback(async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.replace('/auth');
      return;
    }
    const { data, error } = await supabase
      .from('test_results')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) setHistory(data || []);
    setLoading(false);
  }, [router]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const deleteHistory = (id: string) => {
    Alert.alert(
      '',
      language === 'ko' ? '이 기록을 삭제하시겠습니까?' : 'Delete this record?',
      [
        { text: language === 'ko' ? '취소' : 'Cancel', style: 'cancel' },
        {
          text: language === 'ko' ? '삭제' : 'Delete',
          style: 'destructive',
          onPress: async () => {
            const { error } = await supabase.from('test_results').delete().eq('id', id);
            if (!error) setHistory(prev => prev.filter(item => item.id !== id));
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View className="flex-1 bg-brand-soft/30">
        <AppHeader />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#8E94F2" />
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-brand-soft/30">
      <AppHeader />
      <View className="px-8 pt-6 pb-4">
        <Text className="text-3xl font-black text-brand-text tracking-tighter">{t('history.title')}</Text>
        <Text className="text-xs font-black text-brand-accent uppercase tracking-widest mt-1">{t('history.desc')}</Text>
      </View>

      {history.length === 0 ? (
        <View className="flex-1 items-center justify-center p-10 mx-8 bg-white/50 rounded-[2.5rem] border-2 border-dashed border-brand-accent/20">
          <View className="w-20 h-20 bg-white rounded-3xl items-center justify-center shadow-xl mb-6">
            <Clock size={40} color="#8E94F2" style={{ opacity: 0.3 }} />
          </View>
          <Text className="text-slate-400 font-bold mb-8 italic">{t('history.empty')}</Text>
          <Link href="/test" asChild>
            <TouchableOpacity className="px-8 py-4 bg-brand-accent rounded-2xl shadow-xl">
              <Text className="text-white font-black uppercase tracking-tighter">{t('history.start_now')}</Text>
            </TouchableOpacity>
          </Link>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 32, paddingBottom: 32, gap: 12 }}
          renderItem={({ item }) => (
            <View className="bg-white p-6 rounded-[2rem] shadow-sm border border-white flex-row items-center justify-between">
              <Link href={`/result/${item.mbti}`} asChild>
                <TouchableOpacity className="flex-1">
                  <View className="flex-row items-center gap-4 mb-2">
                    <Text className="text-2xl font-black text-brand-accent tracking-tighter">{item.mbti}</Text>
                    <View className="bg-brand-mint/50 px-2 py-0.5 rounded-lg">
                      <Text className="text-xs font-black text-slate-400 uppercase tracking-widest">{item.title}</Text>
                    </View>
                  </View>
                  <View className="flex-row items-center gap-2">
                    <Calendar size={12} color="#CBD5E1" />
                    <Text className="text-xs font-bold text-slate-300 italic uppercase">
                      {new Date(item.created_at).toLocaleDateString()}
                    </Text>
                  </View>
                </TouchableOpacity>
              </Link>
              <View className="flex-row items-center gap-2">
                <TouchableOpacity
                  onPress={() => deleteHistory(item.id)}
                  className="p-3 rounded-xl"
                >
                  <Trash2 size={20} color="#E2E8F0" />
                </TouchableOpacity>
                <Link href={`/result/${item.mbti}`} asChild>
                  <TouchableOpacity className="p-3 bg-brand-soft/50 rounded-xl">
                    <ChevronRight size={20} color="#6366F1" />
                  </TouchableOpacity>
                </Link>
              </View>
            </View>
          )}
        />
      )}
      <AppFooter />
    </View>
  );
}
