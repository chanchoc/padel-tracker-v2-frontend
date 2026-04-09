/* global setTimeout */
import { Link } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, Pressable, Text, View } from "react-native";
import React from "react";

export function AnimatedMatchCard({ match, index }) {
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (index < 10) {
            Animated.timing(opacity, {
                toValue: 1,
                duration: 300,
                delay: index * 200,
                useNativeDriver: true,
            }).start();
        } else {
            opacity.setValue(1);
        }
    }, [opacity, index]);

    return (
        <Animated.View style={{ opacity }}>
            <MatchCard match={match} />
        </Animated.View>
    );
}

export function MatchCard({ match }) {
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

    const opponents = match?.opponents.length > 0 ? [...match.opponents.map((player) => player.name)] : null;
    const teammates = match?.teammates.length > 0 ? [...match.teammates.map((player) => player.name), "You"] : null;

    return (
        <Link href={`match-details/${match._id}`} asChild>
            <Pressable className="active:opacity-80 bg-surface border border-[#2a2a1f] rounded-2xl p-4">
                {/* Header */}
                <View className="flex-row justify-between items-center">
                    <View className="flex-col justify-center items-start">
                        <Text className="font-lexend-bold text-lg text-tprimary">{match?.score || "No score"}</Text>
                        <Text className="font-lexend-semibold text-xs tracking-wide text-tsecondary">
                            {new Date(match.date).toLocaleDateString("en-US", {
                                day: "numeric",
                                weekday: "short",
                                month: "long",
                                year: "numeric",
                            })}
                        </Text>
                    </View>
                    <Text
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-lexend-bold tracking-widest border 
                            ${results[match?.result || "DNF"]["textColor"]} 
                            ${results[match?.result || "DNF"]["bg"]} 
                            ${results[match?.result || "DNF"]["border"]}`}
                    >
                        {results[match?.result || "DNF"]["text"]}
                    </Text>
                </View>
                <View className="w-full h-px bg-divider my-3" />
                {/* Players */}
                {!opponents && !teammates ? (
                    <Text className="text-gray-500 text-lg font-lexend-semibold mb-3">No players</Text>
                ) : (
                    <View className="mb-3 gap-3">
                        <View className="flex-row items-center gap-2">
                            <View
                                className={`w-1.5 h-1.5 rounded-full ${results[match?.result || "DNF"]["teammatesBg"]}`}
                            />
                            <Text
                                className={`text-sm font-lexend-semibold ${results[match?.result || "DNF"]["teammatesColor"]}`}
                            >
                                {!teammates ? "No teammates" : teammates.join(" & ")}
                            </Text>
                        </View>
                        <View className="flex-row items-center gap-2">
                            <View
                                className={`w-1.5 h-1.5 rounded-full ${results[match?.result || "DNF"]["opponentsBg"]}`}
                            />
                            <Text
                                className={`text-sm font-lexend-semibold ${results[match?.result || "DNF"]["opponentsColor"]}`}
                            >
                                {!opponents ? "No opponents" : opponents.join(" & ")}
                            </Text>
                        </View>
                    </View>
                )}
                {/* Location & Level */}
                <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-2">
                        <Text className="text-tsecondary font-lexend-semibold text-sm">
                            {match?.location || "No location"}
                        </Text>
                    </View>
                    <View className="bg-slate-700 px-3 py-1 rounded-full">
                        <Text className="text-white font-lexend-bold text-sm">{"CAT " + (match?.level || "?")}</Text>
                    </View>
                </View>
            </Pressable>
        </Link>
    );
}

export function MatchCardSkeleton({ index }) {
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const animation = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 0.5,
                    duration: 1000,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1000,
                    useNativeDriver: true,
                }),
            ]),
        );
        setTimeout(() => animation.start(), index * 200);
        return () => animation.stop();
    }, [pulseAnim, index]);

    return (
        <Animated.View style={{ opacity: pulseAnim }} className="mb-3">
            <View className="px-6 py-3 shadow-sm bg-surface border border-[#2a2a1f] rounded-2xl p-4">
                {/* Header skeleton */}
                <View className="flex-row justify-between items-center">
                    <View className="w-32 h-6 bg-gray-800 rounded" />
                    <View className="w-20 h-4 bg-gray-800 rounded" />
                </View>

                <View className="w-full h-px bg-divider my-3" />
                {/* Players skeleton */}
                <View className="mb-3 gap-3">
                    <View className="flex-row items-center gap-2">
                        <View className="w-4 h-4 bg-gray-800 rounded-full" />
                        <View className="w-40 h-4 bg-gray-800 rounded" />
                    </View>
                    <View className="flex-row items-center gap-2">
                        <View className="w-4 h-4 bg-gray-800 rounded-full" />
                        <View className="w-36 h-4 bg-gray-800 rounded" />
                    </View>
                </View>
                {/* Location & Level skeleton */}
                <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-2">
                        <View className="w-4 h-4 bg-gray-800 rounded-full" />
                        <View className="w-24 h-4 bg-gray-800 rounded" />
                    </View>
                    <View className="w-12 h-6 bg-gray-800 rounded-full" />
                </View>
            </View>
        </Animated.View>
    );
}

export const AnimatedMatchCardMemo = React.memo(AnimatedMatchCard);
export const MatchCardMemo = React.memo(MatchCard);
