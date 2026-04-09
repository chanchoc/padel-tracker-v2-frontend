import React, { useState } from "react";
import { useController } from "react-hook-form";
import { FlatList, Modal, Pressable, Text, View } from "react-native";
import { DropdownIcon } from "./Icons.jsx";

export function FormDropdown({
    control,
    name,
    label,
    labelClass,
    placeholder,
    textClass,
    options = [],
    displayKey = "name",
    valueKey = "_id",
    icon,
    required = false,
    updating = false,
    multiple = false,
    ...props
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const {
        field: { onChange, value },
        fieldState: { error },
    } = useController({
        control,
        name,
    });
    const selectedItems = multiple
        ? options.filter((item) => value?.includes(item[valueKey]))
        : [options.find((item) => item[valueKey] === value)].filter(Boolean);

    const handleSelect = (item) => {
        if (multiple) {
            const newValue = value?.includes(item[valueKey])
                ? value.filter((id) => id !== item[valueKey])
                : [...(value || []), item[valueKey]];
            onChange(newValue);
        } else {
            onChange(item[valueKey]);
        }
        setIsOpen(false);
        setIsFocused(false);
    };

    const displayText = multiple
        ? selectedItems.length > 0
            ? selectedItems.map((item) => item[displayKey]).join(", ")
            : placeholder
        : selectedItems[0]?.[displayKey] || placeholder;

    return (
        <View className="mb-4 justify-center">
            {/* Label */}
            <View className="flex-row items-center mb-1">
                <Text className={`${labelClass ? labelClass : "text-tprimary font-lexend-semibold text-base"}`}>
                    {label}
                </Text>
                {required && <Text className="text-red-600 ml-1 font-lexend-semibold">*</Text>}
            </View>
            {/* Dropdown Button */}
            <Pressable
                onPress={() => {
                    setIsOpen(true);
                    setIsFocused(true);
                }}
                className={`bg-slate-100 rounded-lg border py-3 px-4 flex-row gap-4 justify-start items-center active:opacity-70 ${
                    error ? "border-red-600 bg-red-50/30" : isFocused ? "border-primary" : "border-border"
                } ${options.length === 0 || updating ? "opacity-50" : ""}`}
                disabled={options.length === 0 || updating}
            >
                {React.cloneElement(icon, { color: error ? "red" : "#6B7280" })}
                <View className="w-px h-full bg-gray-400" />
                <View className="flex-1 justify-center">
                    {multiple && selectedItems.length > 0 ? (
                        <View className="flex-row flex-wrap gap-2">
                            {selectedItems.map((item) => (
                                <View
                                    key={item[valueKey]}
                                    className="bg-background/20 rounded-full px-4 py-1 flex-row gap-2 items-center"
                                >
                                    <Text className="text-background text-sm font-lexend">{item[displayKey]}</Text>
                                    <Pressable onPress={() => handleSelect(item)} className="p-0 m-0">
                                        <Text className="text-background font-lexend text-lg">×</Text>
                                    </Pressable>
                                </View>
                            ))}
                        </View>
                    ) : (
                        <Text
                            className={`${textClass ? textClass : "text-base"} font-lexend ${
                                selectedItems.length > 0 ? "text-background" : "text-gray-400"
                            }`}
                        >
                            {displayText}
                        </Text>
                    )}
                </View>
                <DropdownIcon color={error ? "#EF4444" : isFocused ? "#1E40AF" : "#9CA3AF"} size={15} />
            </Pressable>
            {/* Modal with options */}
            {isOpen ? (
                <Modal transparent animationType="fade" onRequestClose={() => setIsOpen(false)}>
                    <Pressable
                        className="flex-1 bg-black/50 justify-center items-center px-6"
                        onPress={() => {
                            setIsOpen(false);
                            setIsFocused(false);
                        }}
                    >
                        <View className="bg-surface rounded-lg max-h-96 w-full shadow-lg">
                            {/* Header */}
                            <View className="p-4 border-b border-primary">
                                <Text className="text-primary font-lexend-semibold text-lg">Select {label}</Text>
                            </View>
                            {/* Options List */}
                            <FlatList
                                data={options}
                                keyExtractor={(item) => item[valueKey]}
                                removeClippedSubviews={false}
                                renderItem={({ item }) => (
                                    <Pressable
                                        onPress={() => handleSelect(item)}
                                        className={`p-4 border-b border-tmuted ${
                                            multiple
                                                ? value?.includes(item[valueKey])
                                                    ? "bg-primary/10"
                                                    : ""
                                                : item[valueKey] === value
                                                  ? "bg-primary/10"
                                                  : ""
                                        }`}
                                    >
                                        <View className="flex-row items-center">
                                            {/* Icon if exists */}
                                            {item.symbol && <Text className="text-xl mr-3">{item.symbol}</Text>}
                                            <View className="flex-1">
                                                <Text
                                                    className={`font-lexend text-base capitalize ${
                                                        multiple
                                                            ? value?.includes(item[valueKey])
                                                                ? "text-primary"
                                                                : "text-tsecondary"
                                                            : item[valueKey] === value
                                                              ? "text-primary"
                                                              : "text-tsecondary"
                                                    }`}
                                                >
                                                    {item[displayKey].replace(/_/g, " ")}
                                                </Text>
                                            </View>
                                            {/* Checkmark for selected */}
                                            {(multiple
                                                ? value?.includes(item[valueKey])
                                                : item[valueKey] === value) && (
                                                <Text className="text-primary text-xl font-lexend">✓</Text>
                                            )}
                                        </View>
                                    </Pressable>
                                )}
                            />
                        </View>
                    </Pressable>
                </Modal>
            ) : null}
            {/* Error Message from Yup*/}
            {error && (
                <View className="mt-2">
                    <Text className="text-red-600 text-xs font-lexend">{error.message}</Text>
                </View>
            )}
        </View>
    );
}
