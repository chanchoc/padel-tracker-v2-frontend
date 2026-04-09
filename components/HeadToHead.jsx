import { Text, View } from "react-native";

export function HeadToHead({ data }) {
    if (!data || data.length === 0) {
        return (
            <View className="w-full bg-surface rounded-lg p-6 shadow-sm mb-4">
                <Text className="text-primary text-center font-lexend">No head-to-head data available</Text>
            </View>
        );
    }

    const sortedData = [...data].sort((a, b) => b.totalMatches - a.totalMatches);

    return (
        <View className="w-full bg-surface rounded-lg shadow-sm overflow-hidden">
            {/* Header */}
            <View className="bg-primary px-4 py-3">
                <Text className="text-background font-lexend-bold text-lg">Head to Head</Text>
            </View>
            {/* Table Header */}
            <View className="flex-row bg-surface px-4 py-3 border-b border-gray-300">
                <Text className="flex-1 text-tprimary font-lexend-semibold text-sm">Player</Text>
                <Text className="w-12 text-tprimary font-lexend-semibold text-sm text-center">GP</Text>
                <Text className="w-10 text-tprimary font-lexend-semibold text-sm text-center">W</Text>
                <Text className="w-10 text-tprimary font-lexend-semibold text-sm text-center">L</Text>
                <Text className="w-10 text-tprimary font-lexend-semibold text-sm text-center">DNF</Text>
                <Text className="w-14 text-tprimary font-lexend-semibold text-sm text-right">WR%</Text>
            </View>
            {/* Table Body */}
            {sortedData.map((player, index) => (
                <View
                    key={player.playerId}
                    className={`flex-row items-center px-4 py-3 border-b border-divider ${
                        index % 2 === 0 ? "bg-surface" : "bg-tmuted"
                    }`}
                >
                    <Text className="flex-1 text-tprimary font-lexend text-base" numberOfLines={2}>
                        {player.name}
                    </Text>
                    <Text className="w-12 text-tprimary text-sm text-center font-lexend-semibold">
                        {player.totalMatches}
                    </Text>
                    <Text className="w-10 text-emerald-300 font-lexend-semibold text-sm text-center">
                        {player.wins}
                    </Text>
                    <Text className="w-10 text-red-300 font-lexend-semibold text-sm text-center">{player.losses}</Text>
                    <Text className="w-10 text-blue-300 font-lexend-semibold text-sm text-center">
                        {player.draws + player.dnf}
                    </Text>
                    <Text className="w-14 text-tprimary font-lexend-bold text-sm text-right">{player.winRate}%</Text>
                </View>
            ))}
        </View>
    );
}
