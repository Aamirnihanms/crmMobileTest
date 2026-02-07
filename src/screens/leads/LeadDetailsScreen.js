// Lead details screen.
// Fetches detailed lead info by ID and displays it in a polished UI.

import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Linking, Alert, View, ActivityIndicator, Image } from "react-native";
import {
    YStack,
    XStack,
    Text,
    Separator,
    Button,
    Card,
    useTheme,
} from "tamagui";
import {
    Phone,
    Mail,
    MapPin,
    Calendar,
    Facebook,
    MessageCircle,
    Briefcase
} from "lucide-react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { getLeadById } from "../../api/services/leadsService";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../config/theme";

function DetailRow({ icon, label, value, isLink, onPress }) {
    return (
        <XStack space="$3" alignItems="center" paddingVertical="$2">
            {/* Icon is passed as an element */}
            {icon}
            <YStack flex={1}>
                <Text color="$colorSecondary" fontSize="$2">{label}</Text>
                {isLink ? (
                    <Text
                        color="$color"
                        fontSize="$4"
                        fontWeight="600"
                        textDecorationLine="underline"
                        onPress={onPress}
                    >
                        {value || "—"}
                    </Text>
                ) : (
                    <Text color="$color" fontSize="$4" fontWeight="600">{value || "—"}</Text>
                )}
            </YStack>
        </XStack>
    );
}

export default function LeadDetailsScreen() {
    const route = useRoute();
    const navigation = useNavigation();
    const { leadId } = route.params;
    const [lead, setLead] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("overview");

    useEffect(() => {
        async function fetchDetails() {
            try {
                const data = await getLeadById(leadId);
                setLead(data.lead);
            } catch (error) {
                console.error("Failed to fetch lead details", error);
                Alert.alert("Error", "Could not load lead details");
            } finally {
                setLoading(false);
            }
        }
        fetchDetails();
    }, [leadId]);

    if (loading) {
        return (
            <ScreenContainer>
                <YStack flex={1} justifyContent="center" alignItems="center">
                    <ActivityIndicator size="large" color={colors.primary} />
                </YStack>
            </ScreenContainer>
        );
    }

    if (!lead) {
        return (
            <ScreenContainer>
                <YStack flex={1} justifyContent="center" alignItems="center">
                    <Text color={colors.textSecondary}>Lead not found.</Text>
                </YStack>
            </ScreenContainer>
        );
    }

    const statusColor = lead.lead_status_details?.color || colors.primary;
    const counselor = lead.counselor_details;
    // Mock score
    const score = (Math.random() * (9.9 - 4.0) + 4.0).toFixed(1);
    const scoreColor = score > 8.0 ? colors.success : score > 6.0 ? colors.warning : colors.danger;

    const openPhone = () => {
        if (lead.phone_number) Linking.openURL(`tel:${lead.phone_number}`);
    };

    const openWhatsApp = () => {
        if (lead.phone_number) Linking.openURL(`whatsapp://send?phone=${lead.phone_number}`);
    };

    const openEmail = () => {
        if (lead.email) Linking.openURL(`mailto:${lead.email}`);
    };

    const renderOverview = () => (
        <YStack space="$4" paddingBottom="$4">
            {/* Contact Info */}
            <Card bordered={false} padded backgroundColor="white" borderRadius={16} shadowColor="rgba(0,0,0,0.05)" shadowRadius={8} shadowOffset={{ width: 0, height: 4 }}>
                <SectionHeader title="Contact Info" />
                <DetailRow
                    icon={<Mail size={20} color={colors.primary} />}
                    label="Email"
                    value={lead.email}
                    isLink
                    onPress={openEmail}
                />
                <Separator marginVertical="$2" borderColor={colors.border} />
                <DetailRow
                    icon={<Phone size={20} color={colors.primary} />}
                    label="Phone"
                    value={lead.phone_number}
                    isLink
                    onPress={openPhone}
                />
                <Separator marginVertical="$2" borderColor={colors.border} />
                <DetailRow
                    icon={<MapPin size={20} color={colors.primary} />}
                    label="Location"
                    value={lead.city || "Not specified"}
                />
            </Card>

            {/* Source & Tracking */}
            <Card bordered={false} padded backgroundColor="white" borderRadius={16} shadowColor="rgba(0,0,0,0.05)" shadowRadius={8} shadowOffset={{ width: 0, height: 4 }}>
                <SectionHeader title="Source & Tracking" />
                <DetailRow
                    icon={<Facebook size={20} color={colors.primary} />}
                    label="Source"
                    value={lead.lead_source_details?.label}
                />
                {lead.facebook_campaign && (
                    <>
                        <Separator marginVertical="$2" borderColor={colors.border} />
                        <DetailRow
                            icon={<Briefcase size={20} color={colors.primary} />}
                            label="Campaign"
                            value={lead.facebook_campaign}
                        />
                    </>
                )}
                <Separator marginVertical="$2" borderColor={colors.border} />
                <DetailRow
                    icon={<Calendar size={20} color={colors.primary} />}
                    label="Created At"
                    value={new Date(lead.created_at).toLocaleDateString()}
                />
            </Card>

            {/* Assigned Counselor */}
            <Card bordered={false} padded backgroundColor="white" borderRadius={16} shadowColor="rgba(0,0,0,0.05)" shadowRadius={8} shadowOffset={{ width: 0, height: 4 }}>
                <SectionHeader title="Assigned Counselor" />
                {counselor ? (
                    <XStack space="$3" alignItems="center" marginTop="$2">
                        <Image
                            source={{ uri: counselor.profile_pic }}
                            style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: '#e1e1e1' }}
                        />
                        <YStack flex={1}>
                            <Text fontSize={16} fontWeight="700" color={colors.textPrimary}>{counselor.full_name}</Text>
                            <Text fontSize={14} color={colors.textSecondary}>{counselor.email}</Text>
                            <View style={{ alignSelf: 'flex-start', backgroundColor: colors.background, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, marginTop: 4 }}>
                                <Text fontSize={12} color={colors.textSecondary} fontWeight="500">{counselor.role_details?.label}</Text>
                            </View>
                        </YStack>
                    </XStack>
                ) : (
                    <Text color={colors.textSecondary} marginTop="$2">No counselor assigned.</Text>
                )}
            </Card>
        </YStack>
    );

    const renderActivity = () => (
        <YStack flex={1} justifyContent="center" alignItems="center" padding="$8">
            <Text color={colors.textSecondary} textAlign="center">No recent activity found.</Text>
            <Button marginTop="$4" variant="outlined" borderColor={colors.primary} color={colors.primary}>Add Note</Button>
        </YStack>
    );

    return (
        <ScreenContainer>
            <ScrollView contentContainerStyle={{ paddingBottom: 40 }} showsVerticalScrollIndicator={false}>

                {/* Header Section */}
                <YStack alignItems="center" space="$2" marginTop="$2" marginBottom="$6">
                    {/* Initial / Avatar Placeholder if no image */}
                    <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary + '10', justifyContent: 'center', alignItems: 'center', marginBottom: 8 }}>
                        <Text fontSize={32} fontWeight="bold" color={colors.primary}>{lead.name?.[0]?.toUpperCase()}</Text>
                        {/* Score Badge Absolute */}
                        <View style={{ position: 'absolute', bottom: 0, right: -10, backgroundColor: scoreColor, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, borderWidth: 2, borderColor: 'white' }}>
                            <Text color="white" fontWeight="bold" fontSize={12}>{score}</Text>
                        </View>
                    </View>

                    <Text fontSize={24} fontWeight="800" color={colors.textPrimary} textAlign="center">{lead.name}</Text>

                    <XStack space="$2" alignItems="center">
                        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: statusColor }} />
                        <Text fontSize={16} color={colors.textSecondary} fontWeight="500">{lead.lead_status_details?.name}</Text>
                    </XStack>

                    {/* Action Buttons */}
                    <XStack space="$3" marginTop="$4" width="100%">
                        <Button
                            flex={1}
                            backgroundColor={colors.primary}
                            color="white"
                            borderRadius={50}
                            icon={<Phone size={18} color="white" />}
                            onPress={openPhone}
                            size="$4"
                        >
                            Call
                        </Button>
                        <Button
                            flex={1}
                            backgroundColor="#25D366" // WhatsApp Brand Color
                            color="white"
                            borderRadius={50}
                            icon={<MessageCircle size={18} color="white" />}
                            onPress={openWhatsApp}
                            size="$4"
                        >
                            WhatsApp
                        </Button>
                    </XStack>
                </YStack>

                {/* Tabs */}
                <XStack mb="$4" borderBottomWidth={1} borderColor={colors.border}>
                    {["Overview", "Notes", "Activity"].map((tab) => {
                        const key = tab.toLowerCase();
                        const isActive = activeTab === key;
                        return (
                            <YStack
                                key={key}
                                flex={1}
                                alignItems="center"
                                borderBottomWidth={isActive ? 2 : 0}
                                borderColor={colors.primary}
                                paddingVertical="$3"
                                onPress={() => setActiveTab(key)}
                            >
                                <Text
                                    fontSize={15}
                                    fontWeight={isActive ? "700" : "500"}
                                    color={isActive ? colors.primary : colors.textSecondary}
                                >
                                    {tab}
                                </Text>
                            </YStack>
                        );
                    })}
                </XStack>

                {/* Tab Content */}
                {activeTab === "overview" && renderOverview()}
                {activeTab === "notes" && renderActivity()}
                {activeTab === "activity" && renderActivity()}

            </ScrollView>
        </ScreenContainer>
    );
}

// Adjust SectionHeader to be less imposing for the card layout
function SectionHeader({ title }) {
    return (
        <Text
            fontSize={14}
            fontWeight="700"
            color={colors.textSecondary}
            marginBottom="$2"
            textTransform="uppercase"
            letterSpacing={1}
        >
            {title}
        </Text>
    );
}
