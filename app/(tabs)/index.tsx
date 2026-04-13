import "@/global.css";
import {Image, Text, View, FlatList} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
import { styled } from "nativewind";
import images from "@/constants/images";
import {HOME_BALANCE, HOME_SUBSCRIPTIONS, HOME_USER, UPCOMING_SUBSCRIPTIONS} from "@/constants/data";
import {icons} from "@/constants/icon";
import dayjs from "dayjs";
import {formatCurrency} from "@/lib/utils";
import ListHeading from "@/components/ListHeading";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import SubscriptionCard from "@/components/SubscriptionCard";
import {useState} from "react";
import { useUser } from '@clerk/expo';

const SafeAreaView = styled(RNSafeAreaView);


export default function App() {

  const [ expandedSubscriptionId, setexpandedSubscriptionId ] = useState<string | null>(null);

    const { user } = useUser();

    const displayName = user?.firstName || user?.fullName || user?.emailAddresses[0]?.emailAddress || 'User';

    return (
    <SafeAreaView className="flex-1 bg-background p-5">

            <FlatList
                ListHeaderComponent={() => (
                    <>
                        <View className="home-header">

                            <View className="home-user">
                                <Image source={images.hasan} className="home-avatar"></Image>
                                <Text className="home-user-name">{displayName}</Text>
                            </View>

                            <Image source={icons.add} className="home-add-icon" />
                        </View>

                        <View className="home-balance-card">
                            <Text className="home-balance-label">Balance</Text>

                            <View className="home-balance-row">
                                <Text className="home-balance-amount">
                                    {formatCurrency(HOME_BALANCE.amount)}
                                </Text>
                                <Text className="home-balance-date">
                                    {dayjs(HOME_BALANCE.nextRenewalDate).format('MM/DD')}
                                </Text>
                            </View>
                        </View>

                        <View className=" mb-5">
                            <ListHeading title={"Upcoming"} />
                            <FlatList
                                data={UPCOMING_SUBSCRIPTIONS}
                                renderItem={({item}) => (<UpcomingSubscriptionCard {...item}/>)}
                                keyExtractor={(item) => item.id}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                ListEmptyComponent={<Text className="home-empty-state">No upcoming renewals yet.</Text>}
                            />
                        </View>

                        <ListHeading title={"All Subscriptions"} />

                    </>
                )}
                data={HOME_SUBSCRIPTIONS}
                keyExtractor={(item) => item.id}
                renderItem={({item}) => (
                    <SubscriptionCard
                        expanded={expandedSubscriptionId === item.id}
                        {...item}
                        onPress={() => setexpandedSubscriptionId((currentId) =>
                                (currentId === item.id ? null :item.id))}
                    />)}
                        extraData={expandedSubscriptionId}
                        ItemSeparatorComponent={() => <View className="h-4" />}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={<Text className="home-empty-state">No subscriptions yet.</Text>}
                        contentContainerClassName="pb-28"
             />

    </SafeAreaView>
  );
}