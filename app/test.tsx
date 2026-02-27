import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { MotiView } from 'moti';
import { ArrowRight, ChevronLeft } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { questions, type Indicator } from '@/data/questions';
import { useLanguage } from '@/context/LanguageContext';

export default function Test() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<Record<Indicator, number>>({
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0,
  });
  const router = useRouter();
  const { language } = useLanguage();

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = (type: Indicator) => {
    const newScores = { ...scores, [type]: scores[type] + 1 };

    if (currentIndex < questions.length - 1) {
      setScores(newScores);
      setCurrentIndex(currentIndex + 1);
    } else {
      const EorI = newScores.E >= newScores.I ? 'E' : 'I';
      const SorN = newScores.S >= newScores.N ? 'S' : 'N';
      const TorF = newScores.T >= newScores.F ? 'T' : 'F';
      const JorP = newScores.J >= newScores.P ? 'J' : 'P';
      const finalMBTI = `${EorI}${SorN}${TorF}${JorP}`;
      router.push(`/result/${finalMBTI}`);
    }
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* Progress Header */}
      <SafeAreaView edges={['top']} className="bg-white shadow-sm border-b border-gray-100">
        <View className="px-8 py-4">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-xs font-black tracking-widest uppercase text-gray-400">
              {language === 'ko' ? `질문 ${currentIndex + 1} / ${questions.length}` : `Question ${currentIndex + 1} of ${questions.length}`}
            </Text>
            <Text className="text-xs font-bold text-brand-primary italic">
              {Math.round(progress)}% {language === 'ko' ? '완료' : 'Complete'}
            </Text>
          </View>
          <View className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <MotiView
              className="h-full bg-brand-primary rounded-full"
              animate={{ width: `${progress}%` } as any}
              transition={{ type: 'timing', duration: 500 }}
            />
          </View>
        </View>
      </SafeAreaView>

      {/* Main Content */}
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 32, paddingVertical: 48 }}
      >
        <MotiView
          key={currentQuestion.id}
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          exit={{ opacity: 0, translateY: -20 }}
          transition={{ type: 'timing', duration: 400 }}
        >
          <Text className="text-2xl font-bold text-center text-brand-text mb-12">
            "{currentQuestion.question[language]}"
          </Text>

          <View className="gap-4">
            {currentQuestion.answers.map((answer, idx) => (
              <TouchableOpacity
                key={idx}
                onPress={() => handleAnswer(answer.type)}
                className="w-full py-6 px-8 bg-white border-2 border-transparent rounded-3xl shadow-md flex-row items-center justify-between"
                activeOpacity={0.8}
              >
                <Text className="text-base font-bold text-brand-primary flex-1 leading-snug mr-4">
                  {answer.text[language]}
                </Text>
                <ArrowRight size={20} color="#6366F1" />
              </TouchableOpacity>
            ))}
          </View>

          <Text className="mt-12 text-center text-xs text-gray-500 italic font-medium" style={{ opacity: 0.4 }}>
            {language === 'ko' ? '가장 솔직한 당신의 모습을 선택해 주세요.' : 'Be as honest as possible for the most accurate result.'}
          </Text>
        </MotiView>
      </ScrollView>

      {/* Footer Navigation */}
      <SafeAreaView edges={['bottom']} className="bg-white/80 border-t border-gray-100">
        <View className="px-8 py-4 flex-row justify-between items-center">
          <TouchableOpacity
            onPress={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)}
            disabled={currentIndex === 0}
            className="flex-row items-center gap-1"
            style={{ opacity: currentIndex === 0 ? 0 : 1 }}
          >
            <ChevronLeft size={16} color="#9CA3AF" />
            <Text className="text-sm font-bold text-gray-400">
              {language === 'ko' ? '이전' : 'Previous'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/')}>
            <Text className="text-xs font-black uppercase tracking-widest text-brand-primary" style={{ opacity: 0.6 }}>
              {language === 'ko' ? '중단하고 나가기' : 'Save & Exit'}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}
