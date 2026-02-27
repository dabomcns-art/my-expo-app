import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { LogIn, UserPlus, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react-native';
import * as WebBrowser from 'expo-web-browser';
import { makeRedirectUri } from 'expo-auth-session';
import { supabase } from '@/utils/supabase';
import { useLanguage } from '@/context/LanguageContext';
import { AppHeader } from '@/components/AppHeader';
import { AppFooter } from '@/components/AppFooter';

WebBrowser.maybeCompleteAuthSession();

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { t } = useLanguage();

  const handleAuth = async () => {
    setLoading(true);
    setError(null);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace('/');
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        Alert.alert('', t('auth.signup_confirm'));
        setIsLogin(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('auth.auth_error'));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const redirectUri = makeRedirectUri({ scheme: 'myexpoapp', path: 'auth' });
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: redirectUri, skipBrowserRedirect: true },
      });
      if (error) throw error;
      if (data.url) {
        const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUri);
        if (result.type === 'success') router.replace('/');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('auth.google_error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-white">
      <AppHeader />
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 32 }}>
        <Text className="text-4xl font-black text-brand-text tracking-tighter mb-2">
          {isLogin ? t('auth.login_title') : t('auth.signup_title')}
        </Text>
        <Text className="text-sm font-bold text-slate-400 italic mb-10">
          {isLogin ? t('auth.login_desc') : t('auth.signup_desc')}
        </Text>

        {/* Email Input */}
        <Text className="text-xs font-black text-brand-accent uppercase tracking-widest ml-1 mb-2">{t('auth.email')}</Text>
        <View className="relative mb-5">
          <View className="absolute left-4 top-4 z-10">
            <Mail size={20} color="#CBD5E1" />
          </View>
          <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholder="example@email.com"
            placeholderTextColor="#CBD5E1"
            className="w-full pl-12 pr-4 py-4 bg-brand-soft/50 border-2 border-transparent rounded-2xl font-bold text-brand-text"
          />
        </View>

        {/* Password Input */}
        <Text className="text-xs font-black text-brand-accent uppercase tracking-widest ml-1 mb-2">{t('auth.password')}</Text>
        <View className="relative mb-5">
          <View className="absolute left-4 top-4 z-10">
            <Lock size={20} color="#CBD5E1" />
          </View>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            placeholder="••••••••"
            placeholderTextColor="#CBD5E1"
            className="w-full pl-12 pr-12 py-4 bg-brand-soft/50 border-2 border-transparent rounded-2xl font-bold text-brand-text"
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-4"
          >
            {showPassword ? <EyeOff size={20} color="#94A3B8" /> : <Eye size={20} color="#94A3B8" />}
          </TouchableOpacity>
        </View>

        {error && (
          <View className="p-4 bg-red-50 rounded-2xl flex-row items-center gap-3 mb-5 border border-red-100">
            <AlertCircle size={16} color="#DC2626" />
            <Text className="text-xs font-black text-red-600 flex-1">{error}</Text>
          </View>
        )}

        <TouchableOpacity
          onPress={handleAuth}
          disabled={loading}
          className="w-full py-5 bg-brand-accent rounded-3xl items-center justify-center flex-row gap-3 mt-2 shadow-lg"
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              {isLogin ? <LogIn size={22} color="white" /> : <UserPlus size={22} color="white" />}
              <Text className="text-white font-black text-lg uppercase tracking-tight">
                {isLogin ? t('auth.signin') : t('auth.signup')}
              </Text>
            </>
          )}
        </TouchableOpacity>

        {/* Divider */}
        <View className="flex-row items-center my-8">
          <View className="flex-1 h-0.5 bg-slate-100" />
          <Text className="px-4 text-xs font-black text-slate-300 uppercase tracking-widest">{t('auth.or')}</Text>
          <View className="flex-1 h-0.5 bg-slate-100" />
        </View>

        {/* Google Login */}
        <TouchableOpacity
          onPress={handleGoogleLogin}
          disabled={loading}
          className="w-full py-4 bg-white border-2 border-slate-100 rounded-2xl flex-row items-center justify-center gap-3"
          style={{ opacity: loading ? 0.7 : 1 }}
        >
          <Text className="text-2xl">G</Text>
          <Text className="font-black text-sm uppercase tracking-tight text-brand-text">{t('auth.google')}</Text>
        </TouchableOpacity>

        {/* Toggle */}
        <View className="mt-10 flex-row justify-center items-center gap-2">
          <Text className="text-xs font-bold text-slate-400">
            {isLogin ? t('auth.no_account') : t('auth.has_account')}
          </Text>
          <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
            <Text className="text-xs font-black text-brand-accent uppercase tracking-tighter">
              {isLogin ? t('auth.signup') : t('auth.signin')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <AppFooter />
    </View>
  );
}
