import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackArrowIcon, EditIcon, LevelIcon, LocationIcon, SideIcon } from "./Icons.jsx";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { getMatch } from "../services/matches.js";
import { MatchDetailsSkeleton } from "./MatchDetailsSkeleton.jsx";
import { ErrorMessage } from "./ErrorMessage.jsx";
import { DeleteMatch } from "./DeleteMatch.jsx";
import { useMatches } from "../hooks/useMatches.js";

export function MatchDetails({ matchId }) {
    const [match, setMatch] = useState([]);
    const [teammates, setTeammates] = useState(null);
    const [opponents, setOpponents] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { refreshTrigger } = useMatches();
    const results = {
        Win: {
            text: "WIN",
            bg: "bg-primary/20",
            textColor: "text-primary",
            border: "border-primary/30",
            teammatesBg: "bg-primary",
            teammatesColor: "text-primary",
            opponentsBg: "bg-tmuted",
            opponentsColor: "text-tmuted",
        },
        Lose: {
            text: "LOSE",
            bg: "bg-red-500/10",
            textColor: "text-red-500",
            border: "border-red-500/20",
            teammatesBg: "bg-tmuted",
            teammatesColor: "text-tmuted",
            opponentsBg: "bg-primary",
            opponentsColor: "text-primary",
        },
        Draw: {
            text: "DRAW",
            bg: "bg-amber-500/10",
            textColor: "text-amber-500",
            border: "border-amber-500/20",
            teammatesBg: "bg-tmuted",
            teammatesColor: "text-tmuted",
            opponentsBg: "bg-tmuted",
            opponentsColor: "text-tmuted",
        },
        DNF: {
            text: "NOT FINISHED",
            bg: "bg-amber-500/10",
            textColor: "text-amber-500",
            border: "border-amber-500/20",
            teammatesBg: "bg-tmuted",
            teammatesColor: "text-tmuted",
            opponentsBg: "bg-tmuted",
            opponentsColor: "text-tmuted",
        },
    };

    useEffect(() => {
        setLoading(true);
        setError(null);
        getMatch(matchId)
            .then((data) => {
                setMatch(data.data);
                setOpponents(
                    data.data?.opponents.length > 0 ? [...data.data.opponents.map((player) => player.name)] : null,
                );
                setTeammates(
                    data.data?.teammates.length > 0
                        ? [...data.data.teammates.map((player) => player.name), "You"]
                        : null,
                );
            })
            .catch((error) => {
                console.error("Error fetching match:", error);
                setError(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [matchId, refreshTrigger]);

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
                    <Text className="text-background font-lexend-bold text-lg">Match Details</Text>
                    <Pressable
                        className="bg-background opacity-40 mx-4 rounded-full h-10 w-10 items-center justify-center"
                        accessibilityLabel="Edit this match"
                        accessibilityHint="Opens the edit form for this match"
                        onPress={() => console.log("Edit match")}
                        disabled={true}
                    >
                        <EditIcon color="#b9f20d" />
                    </Pressable>
                </View>
                <ScrollView>
                    {/* Loading skeleton */}
                    <MatchDetailsSkeleton />
                </ScrollView>
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView className="flex-1 py-4 px-6 bg-background">
                {/* Header */}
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
                    <Text className="text-background font-lexend-bold text-lg">Match Details</Text>
                    <Pressable
                        className="bg-background opacity-40 mx-4 rounded-full h-10 w-10 items-center justify-center"
                        accessibilityLabel="Edit this match"
                        accessibilityHint="Opens the edit form for this match"
                        onPress={() => console.log("Edit match")}
                        disabled={true}
                    >
                        <EditIcon color="#b9f20d" />
                    </Pressable>
                </View>
                {/* Error message */}
                <ScrollView>
                    <ErrorMessage message={"Error loading match details"} classes={"py-0"} />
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
                <Text className="text-background font-lexend-bold text-lg">Match Details</Text>
                <Pressable
                    className="bg-background mx-4 rounded-full h-10 w-10 items-center justify-center active:opacity-50"
                    accessibilityLabel="Edit this match"
                    accessibilityHint="Opens the edit form for this match"
                    onPress={() => router.push(`/edit-match/${matchId}`)}
                >
                    <EditIcon color="#b9f20d" />
                </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Results */}
                <View
                    className={`flex-1 items-center justify-center space-y-3 rounded-lg shadow-sm mb-4 py-6 border ${results[match?.result || "DNF"]["bg"]} ${results[match?.result || "DNF"]["border"]}`}
                >
                    <Text
                        className={`text-3xl font-lexend-bold text-center ${results[match?.result || "DNF"]["textColor"]} `}
                    >
                        {match?.score || match?.result}
                    </Text>
                    <Text
                        className={`font-lexend-semibold text-lg tracking-wide ${results[match?.result || "DNF"]["textColor"]} `}
                    >
                        {new Date(match.date).toLocaleDateString("en-US", {
                            day: "numeric",
                            weekday: "short",
                            month: "long",
                            year: "numeric",
                        })}
                    </Text>
                </View>
                {/* Players */}
                <View className="flex-1 bg-surface rounded-lg p-4 shadow-sm mb-4 gap-2">
                    <Text className="text-tsecondary text-lg font-lexend-bold">Players</Text>
                    <View className="w-full h-px bg-divider my-1" />
                    <View className="flex-row gap-4 items-center">
                        <View
                            className={`w-1.5 h-1.5 rounded-full ${results[match?.result || "DNF"]["teammatesBg"]}`}
                        />
                        <Text
                            className={`text-lg font-lexend-semibold ${results[match?.result || "DNF"]["teammatesColor"]}`}
                        >
                            {!teammates ? "No teammates" : teammates.join(" & ")}
                        </Text>
                    </View>
                    <View className="flex-row gap-4 items-center">
                        <View
                            className={`w-1.5 h-1.5 rounded-full ${results[match?.result || "DNF"]["opponentsBg"]}`}
                        />
                        <Text
                            className={`text-lg font-lexend-semibold ${results[match?.result || "DNF"]["opponentsColor"]}`}
                        >
                            {!opponents ? "No opponents" : opponents.join(" & ")}
                        </Text>
                    </View>
                </View>
                {/* Match information */}
                <View className="flex-1 bg-surface rounded-lg p-4 shadow-sm mb-4 gap-2">
                    <Text className="text-tsecondary text-lg font-lexend-bold">Match information</Text>
                    <View className="w-full h-px bg-divider my-1" />
                    <View className="flex-row gap-4 items-center">
                        <LocationIcon color="#b1b1a1" size={24} />
                        <Text className="text-tprimary text-lg font-lexend">{match?.location || "No location"}</Text>
                    </View>
                    <View className="flex-row gap-4 items-center">
                        <LevelIcon color="#b1b1a1" size={24} />
                        <Text
                            className={`text-tprimary text-lg ${!match?.level ? "font-lexend-italic" : "font-poppins"}`}
                        >
                            {match?.level || "Unknown"}
                        </Text>
                    </View>
                    <View className="flex-row gap-4 items-center">
                        <SideIcon color="#b1b1a1" size={24} />
                        <Text className="text-tprimary text-lg font-lexend">{match?.side || "Right"}</Text>
                    </View>
                </View>
                {/* Comments */}
                <View className="flex-1 bg-surface rounded-lg p-4 shadow-sm mb-6 gap-3">
                    <Text className="text-tsecondary text-lg font-lexend-bold">Comments</Text>
                    <View className="w-full h-px bg-divider my-1" />
                    {match?.comment && match.comment.trim().length > 0 ? (
                        <Text className="text-tprimary text-lg font-lexend">{match.comment}</Text>
                    ) : (
                        <Text className="text-tmuted text-lg font-lexend">No comments</Text>
                    )}
                </View>
                {/* Delete */}
                <View className="flex-1 w-full h-px bg-divider mb-6" />
                <View className="mb-6 flex-row items-center justify-center">
                    <DeleteMatch matchId={matchId} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
