import { useLocalSearchParams } from "expo-router";
import { MatchDetails } from "../../components/MatchDetails.jsx";
import { View } from "react-native";

export default function MatchDetailsScreen() {
    const { id } = useLocalSearchParams();

    return (
        <View style={{ flex: 1 }} collapsable={false}>
            <MatchDetails matchId={id} />
        </View>
    );
}
