import { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { User, Mail, Lock, Trash2, LogOut, ChevronRight, AlertCircle, Calendar } from 'lucide-react-native';
import { supabase } from '@/utils/supabase';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { useLanguage } from '@/context/LanguageContext';
import { AppHeader } from '@/components/AppHeader';
import { AppFooter } from '@/components/AppFooter';

export default function Profile() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { t, language } = useLanguage();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace('/auth');
        return;
      }
      setUser(session.user);
      setLoading(false);
    });
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace('/');
  };

  const handleResetPassword = async () => {
    if (!user?.email) return;
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
      redirectTo: 'myexpoapp://auth',
    });
    if (error) setError(error.message);
    else Alert.alert('', t('profile.reset_email_sent'));
    setLoading(false);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      '',
      t('profile.delete_confirm'),
      [
        { text: language === 'ko' ? '취소' : 'Cancel', style: 'cancel' },
        {
          text: language === 'ko' ? '탈퇴' : 'Delete',
          style: 'destructive',
          onPress: async () => {
            if (!user?.id) return;
            setLoading(true);
            try {
              await supabase.from('test_results').delete().eq('user_id', user.id);
              const { error } = await supabase.rpc('delete_user_account');
              if (error) throw error;
              await supabase.auth.signOut();
              Alert.alert('', t('profile.delete_success'));
              router.replace('/');
            } catch (err) {
              setError(err instanceof Error ? err.message : '오류가 발생했습니다.');
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View className="flex-1 bg-white">
        <AppHeader />
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#8E94F2" />
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <AppHeader />
      <ScrollView contentContainerStyle={{ padding: 32 }}>
        <View className="mb-10">
          <Text className="text-3xl font-black text-brand-text tracking-tighter">{t('profile.title')}</Text>
          <Text className="text-xs font-black text-brand-accent uppercase tracking-widest mt-1">{t('profile.desc')}</Text>
        </View>

        {/* Profile Card */}
        <View className="p-8 bg-brand-mint/30 rounded-[2.5rem] border border-brand-mint mb-8">
          <View className="flex-row items-center gap-6 mb-6">
            <View className="w-20 h-20 bg-white rounded-[2rem] items-center justify-center shadow-xl border-4 border-white overflow-hidden">
              {user?.user_metadata?.avatar_url ? (
                <Image source={{ uri: user.user_metadata.avatar_url }} className="w-full h-full" resizeMode="cover" />
              ) : (
                <User size={40} color="#8E94F2" />
              )}
            </View>
            <View>
              <Text className="font-black text-brand-text text-2xl tracking-tighter">
                {user?.user_metadata?.full_name || (language === 'ko' ? '사용자' : 'User')}
              </Text>
              <View className="flex-row items-center gap-2 mt-1">
                <Mail size={14} color="#94A3B8" />
                <Text className="text-xs font-bold text-slate-400 italic">{user?.email}</Text>
              </View>
            </View>
          </View>
          <View className="flex-row items-center gap-2 bg-white/60 px-4 py-2.5 rounded-2xl self-start border border-white/50">
            <Calendar size={14} color="#8E94F2" />
            <Text className="text-xs font-black text-brand-accent uppercase tracking-widest">
              {t('profile.joined')}: {new Date(user?.created_at || '').toLocaleDateString()}
            </Text>
          </View>
        </View>

        {error && (
          <View className="p-5 bg-red-50 rounded-[2rem] flex-row items-center gap-3 mb-8 border border-red-100">
            <AlertCircle size={20} color="#DC2626" />
            <Text className="text-xs font-black text-red-600 flex-1">{error}</Text>
          </View>
        )}

        {/* Settings */}
        <Text className="text-xs font-black text-slate-300 px-2 uppercase tracking-widest mb-4">{t('profile.settings')}</Text>

        <TouchableOpacity
          onPress={handleResetPassword}
          className="w-full flex-row items-center justify-between p-6 bg-brand-soft/30 rounded-3xl mb-3"
        >
          <View className="flex-row items-center gap-4">
            <View className="w-12 h-12 bg-white rounded-2xl items-center justify-center shadow-sm">
              <Lock size={24} color="#94A3B8" />
            </View>
            <Text className="font-black text-brand-text uppercase tracking-tight">{t('profile.reset_password')}</Text>
          </View>
          <ChevronRight size={20} color="#CBD5E1" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleLogout}
          className="w-full flex-row items-center justify-between p-6 bg-brand-soft/30 rounded-3xl mb-8"
        >
          <View className="flex-row items-center gap-4">
            <View className="w-12 h-12 bg-white rounded-2xl items-center justify-center shadow-sm">
              <LogOut size={24} color="#94A3B8" />
            </View>
            <Text className="font-black text-brand-text uppercase tracking-tight">{t('profile.logout')}</Text>
          </View>
          <ChevronRight size={20} color="#CBD5E1" />
        </TouchableOpacity>

        <Text className="text-xs font-black text-red-300 px-2 uppercase tracking-widest mb-4">{t('profile.danger_zone')}</Text>

        <TouchableOpacity
          onPress={handleDeleteAccount}
          className="w-full flex-row items-center justify-between p-6 bg-red-50/50 rounded-3xl border border-red-100/50"
        >
          <View className="flex-row items-center gap-4">
            <View className="w-12 h-12 bg-white rounded-2xl items-center justify-center shadow-sm">
              <Trash2 size={24} color="#FCA5A5" />
            </View>
            <Text className="font-black text-red-700 uppercase tracking-tight">{t('profile.delete_account')}</Text>
          </View>
          <ChevronRight size={20} color="#FCA5A5" />
        </TouchableOpacity>
      </ScrollView>
      <AppFooter />
    </View>
  );
}
