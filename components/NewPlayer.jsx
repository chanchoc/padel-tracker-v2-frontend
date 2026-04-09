import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { FormInput } from "./FormInput.jsx";
import { PlusIcon, UserIcon } from "./Icons.jsx";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import Toast from "react-native-toast-message";
import { createPlayer } from "../services/players.js";
import { usePlayers } from "../hooks/usePlayers.js";

const playerSchema = yup.object({
    name: yup.string().required("Name is required").max(100, "Name must be at most 100 characters"),
});

export function NewPlayer({ players, onCreated, refresh = false, fastCreate = false, updating = false }) {
    const [isLoading, setIsLoading] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const { refreshPlayers } = usePlayers();
    const { control, handleSubmit, reset } = useForm({
        resolver: yupResolver(playerSchema),
        mode: "onChange",
        defaultValues: {
            name: "",
        },
    });

    const handleNewPlayerPress = () => {
        setShowConfirm(true);
    };

    const confirmNewPlayer = async (data) => {
        const formattedPlayer = formatPlayer(data);
        const isDuplicate = players.some(
            (player) => player.name.toLowerCase().trim() === formattedPlayer.name.toLowerCase(),
        );
        if (isDuplicate) {
            cancelNewPlayer();
            Toast.show({
                type: "error",
                text1: "Duplicate player",
                text2: "A player with this name already exists",
                position: "top",
                visibilityTime: 1500,
            });
            return;
        }
        setIsLoading(true);
        try {
            const response = await createPlayer(formattedPlayer);
            const newPlayer = response?.data;
            if (!newPlayer._id) {
                throw new Error("Player creation failed");
            }
            if (refresh) refreshPlayers();
            onCreated?.(newPlayer);
            reset({ name: "" });
            Toast.show({
                type: "success",
                text1: "Player created",
                text2: `${newPlayer.name} has been added successfully`,
                position: "top",
                visibilityTime: 1500,
            });
            setShowConfirm(false);
        } catch (error) {
            console.error("New player creation error:", error);
            Toast.show({
                type: "error",
                text1: "Creation failed",
                text2: "Please try again",
                position: "top",
                visibilityTime: 1500,
            });
        } finally {
            setIsLoading(false);
        }
    };

    const cancelNewPlayer = () => {
        reset({ name: "" });
        setShowConfirm(false);
    };

    const formatPlayer = (data) => {
        return { name: data.name.trim() };
    };

    return (
        <>
            {fastCreate ? (
                <Pressable
                    className={`rounded-lg bg-primary/10 px-3 py-1 active:opacity-50 border border-primary ${
                        updating ? "opacity-50" : ""
                    }`}
                    onPress={handleNewPlayerPress}
                    disabled={isLoading || updating}
                >
                    <Text className="text-primary text-sm font-lexend-semibold">+ New player</Text>
                </Pressable>
            ) : (
                <Pressable
                    className="bg-background mx-4 rounded-full h-10 w-10 items-center justify-center active:opacity-50"
                    onPress={handleNewPlayerPress || updating}
                    disabled={isLoading}
                >
                    <PlusIcon color="#b9f20d" />
                </Pressable>
            )}
            {showConfirm ? (
                <Modal transparent={true} animationType="fade" onRequestClose={cancelNewPlayer}>
                    <View className="flex-1 bg-black/50 justify-center items-center px-6">
                        <View className="bg-surface rounded-xl p-6 w-full max-w-sm">
                            <Text className="text-xl font-lexend-bold text-primary mb-2">Create new player:</Text>
                            <FormInput
                                control={control}
                                name="name"
                                label="Player Name"
                                placeholder="Player Name"
                                keyboardType="default"
                                required={true}
                                maxLength={100}
                                icon={<UserIcon size={24} />}
                                updating={isLoading}
                            />
                            <View className="flex-row gap-3">
                                <Pressable
                                    className={`flex-1 bg-gray-200 py-3 rounded-lg active:opacity-70 ${
                                        isLoading ? "opacity-50" : ""
                                    }`}
                                    onPress={cancelNewPlayer}
                                    disabled={isLoading}
                                >
                                    <Text className="text-gray-800 text-center font-lexend-semibold">Cancel</Text>
                                </Pressable>

                                <Pressable
                                    className={`flex-1 bg-primary py-3 rounded-lg active:opacity-70 ${
                                        isLoading ? "opacity-50" : ""
                                    }`}
                                    onPress={handleSubmit(confirmNewPlayer)}
                                    disabled={isLoading}
                                >
                                    <Text className="text-background text-center font-lexend-semibold">
                                        {isLoading ? "Creating..." : "Create"}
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
