import { FlatList, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackArrowIcon, PlusIcon } from "./Icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { getPlayers } from "../services/players.js";
import { ErrorMessage } from "./ErrorMessage.jsx";
import { PlayerCard, PlayerCardSkeleton } from "./PlayerCard.jsx";
import { usePlayers } from "../hooks/usePlayers.js";
import { NewPlayer } from "./NewPlayer.jsx";

export function PlayersManager() {
    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { refreshTrigger } = usePlayers();

    useEffect(() => {
        getPlayers()
            .then((data) => {
                setPlayers(orderPlayersByMatchesAndName(data.data));
            })
            .catch((error) => {
                console.error("Error fetching players:", error);
                setError(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [refreshTrigger]);

    const orderPlayersByMatchesAndName = (playersList) => {
        return playersList.sort((a, b) => {
            const matchDiff = (b.matchCount || 0) - (a.matchCount || 0);
            if (matchDiff !== 0) return matchDiff;
            return a.name.localeCompare(b.name);
        });
    };

    if (loading) {
        return (
            <SafeAreaView className="flex-1 py-4 px-6 bg-background">
                {/* Sticky Header */}
                <View
                    className="flex-row items-center justify-between rounded-lg p-4 mb-4 bg-slate-900 sticky"
                    style={{ backgroundColor: "#b9f20d" }}
                >
                    <Pressable
                        className="bg-background mx-4 rounded-full h-10 w-10 items-center justify-center active:opacity-50"
                        accessibilityLabel="Go back to matches list"
                        accessibilityHint="Returns to the matches list without saving"
                        onPress={() => router.back()}
                    >
                        <BackArrowIcon color="#b9f20d" />
                    </Pressable>
                    <Text className="text-background font-lexend-bold text-lg">Players Manager</Text>
                    <Pressable
                        className="bg-background mx-4 rounded-full h-10 w-10 items-center justify-center opacity-50"
                        accessibilityLabel="Save new match"
                        accessibilityHint="Saves the new match and returns to the expenses list"
                        disabled={true}
                    >
                        <PlusIcon color="#b9f20d" />
                    </Pressable>
                </View>
                {/* Loading skeleton */}
                <View className="bg-surface p-4 rounded-lg shadow-sm">
                    {[0, 1, 2].map((index) => (
                        <PlayerCardSkeleton key={index} index={index} />
                    ))}
                </View>
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView className="flex-1 py-4 px-6 bg-background">
                {/* Sticky Header */}
                <View
                    className="flex-row items-center justify-between rounded-lg p-4 mb-4 bg-slate-900 sticky"
                    style={{ backgroundColor: "#b9f20d" }}
                >
                    <Pressable
                        className="bg-background mx-4 rounded-full h-10 w-10 items-center justify-center active:opacity-50"
                        accessibilityLabel="Go back to matches list"
                        accessibilityHint="Returns to the matches list without saving"
                        onPress={() => router.back()}
                    >
                        <BackArrowIcon color="#b9f20d" />
                    </Pressable>
                    <Text className="text-background font-lexend-bold text-lg">Players Manager</Text>
                    <Pressable
                        className="bg-background mx-4 rounded-full h-10 w-10 items-center justify-center opacity-50"
                        accessibilityLabel="Save new match"
                        accessibilityHint="Saves the new match and returns to the expenses list"
                        disabled={true}
                    >
                        <PlusIcon color="#b9f20d" />
                    </Pressable>
                </View>
                {/* Error Message */}
                <ScrollView>
                    <ErrorMessage
                        message="There was an error loading the players. Please try again later."
                        classes={"pb-0 pt-0"}
                    />
                </ScrollView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 py-4 px-6 bg-background">
            {/* Sticky Header */}
            <View
                className="flex-row items-center justify-between rounded-lg p-4 mb-4 bg-slate-900 sticky"
                style={{ backgroundColor: "#b9f20d" }}
            >
                <Pressable
                    className="bg-background mx-4 rounded-full h-10 w-10 items-center justify-center active:opacity-50"
                    accessibilityLabel="Go back to matches list"
                    accessibilityHint="Returns to the matches list without saving"
                    onPress={() => router.back()}
                >
                    <BackArrowIcon color="#b9f20d" />
                </Pressable>
                <Text className="text-background font-lexend-bold text-lg">Players Manager</Text>
                <NewPlayer players={players} refresh={true} />
            </View>
            {/* Flatlist */}
            <View className="flex-1 justify-center items-center bg-surface p-4 rounded-lg shadow-sm">
                {players.length === 0 ? (
                    <View className="flex-1 items-center justify-center">
                        <View className="items-center">
                            <Text className="text-2xl font-lexend-bold text-primary mb-2 text-center">
                                No players yet
                            </Text>
                            <Text className="text-primary font-lexend text-center mb-2 leading-6">
                                Start adding players to keep track of who you play with and view their stats over time.
                            </Text>
                            <View className="bg-primary/10 rounded-lg px-4 py-3 border border-primary">
                                <Text className="text-primary font-lexend-semibold text-center">
                                    Tap the + button to create your first player
                                </Text>
                            </View>
                        </View>
                    </View>
                ) : (
                    <FlatList
                        data={players}
                        keyExtractor={(item) => item._id.toString()}
                        removeClippedSubviews={false}
                        renderItem={({ item, index }) => <PlayerCard player={item} />}
                        className="flex-1 w-full"
                        showsVerticalScrollIndicator={false}
                    />
                )}
            </View>
        </SafeAreaView>
    );
}
