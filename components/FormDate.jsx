import { useState } from "react";
import { useController } from "react-hook-form";
import { Modal, Platform, Pressable, Text, View } from "react-native";
import { CalendarIcon } from "./Icons.jsx";
import DateTimePicker from "@react-native-community/datetimepicker";

export function FormDate({
    control,
    name,
    label,
    labelClass,
    placeholder,
    textClass,
    required = false,
    maxDate = new Date(),
    updating = false,
    deletable = false,
    ...props
}) {
    const [showPicker, setShowPicker] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const {
        field: { onChange, value },
        fieldState: { error },
    } = useController({
        control,
        name,
    });

    const selectedDate = value ? new Date(value) : null;

    const handleDateChange = (event, selectedDate) => {
        if (Platform.OS === "android") {
            setShowPicker(false);
            setIsFocused(false);
        }
        if (selectedDate) {
            onChange(selectedDate.toISOString());
        }
    };

    const handleIOSConfirm = () => {
        setShowPicker(false);
        setIsFocused(false);
    };

    const formatDate = (date) => {
        return date.toLocaleDateString("en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    return (
        <View className="mb-4">
            {/* Label */}
            <View className="flex-row items-center mb-1">
                <Text className={`${labelClass ? labelClass : "text-tprimary font-lexend-semibold text-base"}`}>
                    {label}
                </Text>
                {required && <Text className="text-red-600 ml-1 font-lexend-semibold">*</Text>}
            </View>
            {/* Date Button */}
            <View
                className={`bg-slate-100 rounded-xl border py-3 px-4 flex-row space-x-4 justify-start items-center ${
                    error ? "border-red-600 bg-red-50/30" : isFocused ? "border-primary" : "border-border"
                } ${updating ? "opacity-50" : ""}`}
            >
                <Pressable
                    onPress={() => {
                        setShowPicker(true);
                        setIsFocused(true);
                    }}
                    className="flex-row items-center gap-4 flex-1 active:opacity-70"
                    disabled={updating}
                >
                    <CalendarIcon color={error ? "#EF4444" : isFocused ? "#1E40AF" : "#6B7280"} />
                    <View className="w-px self-stretch bg-gray-400" />
                    <Text
                        className={`text-base font-lexend ${selectedDate ? "text-background" : "text-gray-400"} ${
                            textClass ? textClass : ""
                        }`}
                    >
                        {selectedDate ? formatDate(selectedDate) : placeholder}
                    </Text>
                </Pressable>
                {selectedDate && !updating && deletable && (
                    <Pressable
                        onPress={() => {
                            onChange(null);
                            setIsFocused(false);
                        }}
                        className="ml-2 active:opacity-70"
                    >
                        <Text className="text-gray-500 text-base font-lexend">×</Text>
                    </Pressable>
                )}
            </View>
            {/* Date Picker */}
            {showPicker && (
                <>
                    {Platform.OS === "ios" ? (
                        <Modal
                            visible={showPicker}
                            transparent
                            animationType="slide"
                            onRequestClose={() => {
                                setShowPicker(false);
                                setIsFocused(false);
                            }}
                        >
                            <View className="flex-1 bg-black/50 justify-end">
                                <View className="bg-surface">
                                    {/* iOS Header */}
                                    <View className="flex-row justify-between items-center p-4 border-b border-border">
                                        <Pressable
                                            onPress={() => {
                                                setShowPicker(false);
                                                setIsFocused(false);
                                            }}
                                            className="active:opacity-70"
                                        >
                                            <Text className="text-red-600 font-lexend text-lg">Cancel</Text>
                                        </Pressable>
                                        <Text className="text-tprimary font-lexend-semibold text-lg">
                                            Select {label}
                                        </Text>
                                        <Pressable onPress={handleIOSConfirm} className="active:opacity-70">
                                            <Text className="text-primary font-lexend text-lg">Done</Text>
                                        </Pressable>
                                    </View>
                                    {/* iOS Picker */}
                                    <DateTimePicker
                                        value={selectedDate || new Date()}
                                        mode="date"
                                        display="spinner"
                                        onChange={handleDateChange}
                                        maximumDate={maxDate}
                                        style={{ backgroundColor: "white" }}
                                    />
                                </View>
                            </View>
                        </Modal>
                    ) : (
                        // Android Picker
                        <DateTimePicker
                            value={selectedDate || new Date()}
                            mode="date"
                            display="calendar"
                            onChange={handleDateChange}
                            maximumDate={maxDate}
                        />
                    )}
                </>
            )}
            {/* Error Message from Yup*/}
            {error && (
                <View className="pt-1">
                    <Text className="text-red-600 text-xs font-lexend">{error.message}</Text>
                </View>
            )}
        </View>
    );
}
