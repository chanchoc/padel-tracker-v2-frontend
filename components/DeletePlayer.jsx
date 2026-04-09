import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { usePlayers } from "../hooks/usePlayers.js";
import { deletePlayer } from "../services/players.js";
import Toast from "react-native-toast-message";

export function DeletePlayer({ playerId, disabled = false, classes = "", name = "Player" }) {
    const [isLoading, setIsLoading] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const { refreshPlayers } = usePlayers();

    const handleDeletePress = () => {
        setShowConfirm(true);
    };

    const confirmDelete = async () => {
        setShowConfirm(false);
        setIsLoading(true);
        try {
            await deletePlayer(playerId);
            refreshPlayers();
            Toast.show({
                type: "success",
                text1: `${name} was deleted`,
                text2: "The player has been removed.",
                position: "top",
                visibilityTime: 1500,
            });
        } catch (error) {
            console.error("Error deleting player:", error);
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
                className={`px-3 py-3 bg-red-500 rounded-lg min-w-[60] active:opacity-70 ${
                    disabled || isLoading ? "opacity-50" : ""
                } ${classes}`}
                onPress={handleDeletePress}
                disabled={disabled || isLoading}
            >
                <Text className="text-white font-lexend-semibold text-center text-xs">
                    {disabled ? "In use" : "Delete"}
                </Text>
            </Pressable>
            <Modal visible={showConfirm} transparent={true} animationType="fade">
                <View className="flex-1 bg-black/50 justify-center items-center px-6">
                    <View className="bg-surface rounded-xl p-6 w-full max-w-sm">
                        <Text className="text-xl font-lexend-bold text-primary mb-2">Confirm delete</Text>
                        <Text className="text-tprimary mb-6 font-lexend">
                            Are you sure you want to delete this player?
                        </Text>
                        <View className="flex-row gap-3">
                            <Pressable
                                className={`flex-1 bg-gray-200 py-3 rounded-lg active:opacity-70 ${
                                    isLoading ? "opacity-50" : ""
                                }`}
                                onPress={cancelDelete}
                                disabled={isLoading}
                            >
                                <Text className="text-background text-center font-lexend-semibold">Cancel</Text>
                            </Pressable>
                            <Pressable
                                className={`flex-1 bg-red-500 py-3 rounded-lg active:opacity-70 ${
                                    isLoading ? "opacity-50" : ""
                                }`}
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
        </>
    );
}
