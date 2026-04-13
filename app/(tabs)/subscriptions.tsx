import { Text, View, FlatList, TextInput, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState, useMemo } from 'react'
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
import { HOME_SUBSCRIPTIONS } from "@/constants/data";
import SubscriptionCard from "@/components/SubscriptionCard";

const SafeAreaView = styled(RNSafeAreaView);

const Subscriptions = () => {
  const [query, setQuery] = useState('');
  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HOME_SUBSCRIPTIONS;
    return HOME_SUBSCRIPTIONS.filter(
      (sub) =>
        sub.name.toLowerCase().includes(q) ||
        sub.category?.toLowerCase().includes(q) ||
        sub.plan?.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SafeAreaView className='flex-1 bg-background'>
      <KeyboardAvoidingView
        className='flex-1'
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}
      >
        <View className='flex-1 p-5'>
          <Text className='text-2xl font-bold text-foreground mb-4'>Subscriptions</Text>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder='Search subscriptions...'
            placeholderTextColor='#9ca3af'
            className='bg-card text-foreground rounded-xl px-4 py-3 mb-5 text-base'
          />

          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <SubscriptionCard
                {...item}
                expanded={expandedSubscriptionId === item.id}
                onPress={() =>
                  setExpandedSubscriptionId((current) =>
                    current === item.id ? null : item.id
                  )
                }
              />
            )}
            extraData={expandedSubscriptionId}
            ItemSeparatorComponent={() => <View className='h-4' />}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text className='text-muted text-center mt-10'>No subscriptions found.</Text>
            }
            contentContainerClassName='pb-28'
            keyboardShouldPersistTaps='handled'
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default Subscriptions
