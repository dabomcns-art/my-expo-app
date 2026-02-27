import { ActivityIndicator, View } from 'react-native';

export function LoadingSpinner() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <ActivityIndicator size="large" color="#8E94F2" />
    </View>
  );
}
