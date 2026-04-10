import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { useMatches } from "../hooks/useMatches.js";
import { deleteMatch } from "../services/matches.js";
import Toast from "react-native-toast-message";
import { router } from "expo-router";

export function DeleteMatch({ matchId }) {
    const [isLoading, setIsLoading] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const { refreshMatches } = useMatches();

    const handleDeletePress = () => {
        setShowConfirm(true);
    };

    const confirmDelete = async () => {
        setShowConfirm(false);
        setIsLoading(true);
        try {
            await deleteMatch(matchId);
            Toast.show({
                type: "success",
                text1: "Match deleted",
                text2: "The match has been removed.",
                position: "top",
                visibilityTime: 1500,
            });
            refreshMatches();
            setTimeout(() => {
                router.replace("/(tabs)");
            }, 300);
        } catch (error) {
            console.error("Error deleting match:", error);
            Toast.show({
                type: "error",
                text1: "Delete failed",
                text2: "Please try again",
                position: "top",
                visibilityTime: 1500,
            });
        } finally {
            setIsLoading(false);
        }
    };

    const cancelDelete = () => {
        setShowConfirm(false);
    };

    return (
        <>
            <Pressable
                className={`bg-red-600 rounded-full py-4 px-6 ${isLoading ? "bg-red-300" : "active:opacity-70"}`}
                onPress={handleDeletePress}
                disabled={isLoading}
            >
                <Text className="text-tprimary text-center font-lexend-semibold text-xl min-w-[28]">
                    {isLoading ? "Deleting..." : "Delete"}
                </Text>
            </Pressable>
            {showConfirm ? (
                <Modal transparent={true} animationType="fade">
                    <View className="flex-1 bg-black/50 justify-center items-center px-6">
                        <View className="bg-surface rounded-xl p-6 w-full max-w-sm">
                            <Text className="text-xl font-lexend-bold text-primary mb-2">Confirm delete</Text>
                            <Text className="text-tprimary mb-6 font-lexend">
                                Are you sure you want to delete this match?
                            </Text>
                            <View className="flex-row gap-3">
                                <Pressable
                                    className="flex-1 bg-gray-200 py-3 rounded-lg active:opacity-70"
                                    onPress={cancelDelete}
                                    disabled={isLoading}
                                >
                                    <Text className="text-gray-800 text-center font-lexend-semibold">Cancel</Text>
                                </Pressable>
                                <Pressable
                                    className="flex-1 bg-red-500 py-3 rounded-lg active:opacity-70"
                                    onPress={confirmDelete}
                                    disabled={isLoading}
                                >
                                    <Text className="text-white text-center font-lexend-semibold">
                                        {isLoading ? "Deleting..." : "Delete"}
                                    </Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </Modal>
            ) : null}
        </>
    );
}
