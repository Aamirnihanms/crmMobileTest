// Leads list with paginated fetch, infinite scroll, and search.
// Uses Tamagui for UI components and Lucide icons.

import React, { useCallback, useEffect, useState, useRef } from "react";
import {
  FlatList,
  RefreshControl,
  View,
  StyleSheet,
  ActivityIndicator
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import {
  Input,
  XStack,
  YStack,
  Text,
  Card,
  Button,
  Theme,
  Spinner,
  useTheme
} from "tamagui";
import { Search, Phone, Mail, MapPin, Calendar, ChevronRight } from "lucide-react-native";
import { getLeads } from "../../api/services/leadsService";
import ScreenContainer from "../../components/common/ScreenContainer";
import { getLeadAge } from "../../utils/leadAge";
import { colors, spacing, radius, typography } from "../../config/theme";

const INITIAL_PAGE_SIZE = 20;

function debounce(func, wait) {
  let timeout;
  return function (...args) {
    const context = this;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), wait);
  };
}

function LeadRow({ item, onPress }) {
  const isNewLead = item.lead_status_details?.value === "new_lead";
  const age = isNewLead ? getLeadAge(item.created_at) : null;
  const statusColor = item.lead_status_details?.color || colors.primary;
  const statusName = item.lead_status_details?.name || "—";
  const source = item.lead_source_details?.label || "Unknown Source";
  const counselor = item.counselor_details?.full_name || "Unassigned";

  // Pseudo-random score for demo (since API might not have it yet)
  const score = (Math.random() * (9.9 - 4.0) + 4.0).toFixed(1);
  const scoreColor = score > 8.0 ? colors.success : score > 6.0 ? colors.warning : colors.danger;

  return (
    <Card
      bordered={false}
      elevate
      onPress={onPress}
      pressStyle={{ scale: 0.98 }}
      animation="quick"
      marginBottom="$3"
      backgroundColor="white"
      borderRadius={16}
      shadowColor="rgba(0,0,0,0.05)"
      shadowRadius={8}
      shadowOffset={{ width: 0, height: 4 }}
      padding="$3"
    >
      <XStack space="$3" alignItems="center">
        {/* Score Badge */}
        <YStack
          width={40}
          height={40}
          borderRadius={12}
          backgroundColor={scoreColor + "20"} // 20% opacity
          justifyContent="center"
          alignItems="center"
        >
          <Text color={scoreColor} fontWeight="bold" fontSize={14}>{score}</Text>
        </YStack>

        {/* Main Content */}
        <YStack flex={1} space="$1">
          <XStack justifyContent="space-between" alignItems="center">
            <Text
              color={colors.textPrimary}
              fontSize={16}
              fontWeight="700"
              numberOfLines={1}
            >
              {item.name || "Unknown Name"}
            </Text>
            {age && (
              <View style={{ backgroundColor: colors.danger + "20", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
                <Text color={colors.danger} fontSize={10} fontWeight="600">{age}</Text>
              </View>
            )}
          </XStack>

          <XStack space="$2" alignItems="center">
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: statusColor }} />
            <Text color={colors.textSecondary} fontSize={13} fontWeight="500">{statusName}</Text>
          </XStack>
        </YStack>

        {/* Chevron or Action */}
        <ChevronRight size={20} color={colors.textSecondary} opacity={0.5} />
      </XStack>

      {/* Footer Info (Separator) */}
      <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 10 }} />

      <XStack justifyContent="space-between" alignItems="center">
        <XStack space="$3">
          <XStack space="$1" alignItems="center">
            <Phone size={12} color={colors.textSecondary} />
            <Text color={colors.textSecondary} fontSize={12}>{item.phone_number?.slice(-4) || "—"}</Text>
          </XStack>
          <XStack space="$1" alignItems="center">
            <Mail size={12} color={colors.textSecondary} />
            <Text color={colors.textSecondary} fontSize={12}>Email</Text>
          </XStack>
        </XStack>
        <Text color={colors.textSecondary} fontSize={11}>{source}</Text>
      </XStack>
    </Card>
  );
}

export default function LeadsScreen() {
  const navigation = useNavigation();
  const [leads, setLeads] = useState([]);
  const [nextPageUrl, setNextPageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // 'all' or 'qualified'

  const loadingMoreRef = useRef(false);

  const fetchLeads = useCallback(async (reset = false, search = "") => {
    if (reset) {
      setLoading(true);
      setLeads([]);
    }

    try {
      const data = await getLeads({
        page: 1,
        page_size: INITIAL_PAGE_SIZE,
        search
      });
      setLeads(data.results || []);
      setNextPageUrl(data.next || null);
    } catch (error) {
      console.error("Failed to fetch leads", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  const handleSearch = useCallback(
    debounce((text) => {
      fetchLeads(true, text);
    }, 500),
    [fetchLeads]
  );

  const onSearchChange = (text) => {
    setSearchQuery(text);
    handleSearch(text);
  };

  const loadMore = useCallback(async () => {
    if (!nextPageUrl || loadingMoreRef.current) return;

    loadingMoreRef.current = true;
    setLoadingMore(true);

    try {
      const data = await getLeads({ nextUrl: nextPageUrl });
      setLeads(prev => [...prev, ...data.results]);
      setNextPageUrl(data.next || null);
    } catch (error) {
      console.error("Failed to load more leads", error);
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  }, [nextPageUrl]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchLeads(true, searchQuery);
  }, [fetchLeads, searchQuery]);

  useEffect(() => {
    fetchLeads(true, "");
  }, [fetchLeads]);

  // Client-side filtering for demo since API support might be limited
  const displayLeads = activeTab === "qualified"
    ? leads.filter(l => l.lead_status_details?.value === "qualified" || l.lead_status_details?.value === "won")
    : leads;

  return (
    <ScreenContainer>
      <YStack space="$4" flex={1}>
        {/* Header Section */}
        <YStack space="$4">
          <XStack alignItems="center" justifyContent="space-between" paddingTop="$2">
            <Text fontSize={28} fontWeight="800" color={colors.textPrimary}>Leads</Text>
            {/* Add Lead Button Placeholder */}
            <Button
              size="$3"
              circular
              backgroundColor={colors.primary}
              color="white"
              icon={<Search size={20} />} // Using Search/Plus icon
              onPress={() => { }}
            />
          </XStack>

          {/* Search Bar */}
          <XStack
            alignItems="center"
            backgroundColor="white"
            borderRadius={12}
            borderWidth={1}
            borderColor={colors.border}
            paddingHorizontal="$3"
            height={48}
            shadowColor={colors.shadow}
            shadowRadius={4}
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={0.05}
          >
            <Search size={20} color={colors.textSecondary} />
            <Input
              flex={1}
              placeholder="Search leads..."
              placeholderTextColor={colors.textSecondary}
              value={searchQuery}
              onChangeText={onSearchChange}
              borderWidth={0}
              backgroundColor="transparent"
              focusStyle={{ borderWidth: 0 }}
              fontSize={16}
              color={colors.textPrimary}
            />
          </XStack>

          {/* Tabs */}
          <XStack space="$4" borderBottomWidth={1} borderColor={colors.border} paddingBottom="$2">
            <Text
              fontSize={16}
              fontWeight={activeTab === "all" ? "700" : "500"}
              color={activeTab === "all" ? colors.primary : colors.textSecondary}
              onPress={() => setActiveTab("all")}
              paddingBottom="$1"
              borderBottomWidth={activeTab === "all" ? 2 : 0}
              borderColor={colors.primary}
            >
              All Leads
            </Text>
            <Text
              fontSize={16}
              fontWeight={activeTab === "qualified" ? "700" : "500"}
              color={activeTab === "qualified" ? colors.primary : colors.textSecondary}
              onPress={() => setActiveTab("qualified")}
              paddingBottom="$1"
              borderBottomWidth={activeTab === "qualified" ? 2 : 0}
              borderColor={colors.primary}
            >
              Qualified
            </Text>
          </XStack>
        </YStack>

        {/* content */}
        {loading && !refreshing ? (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        ) : (
          <FlatList
            data={displayLeads}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <LeadRow
                item={item}
                onPress={() => navigation.navigate("LeadDetails", { leadId: item.id })}
              />
            )}
            contentContainerStyle={{ paddingBottom: 20, paddingTop: 10 }}
            showsVerticalScrollIndicator={false}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
            }
            ListFooterComponent={
              loadingMore ? (
                <View style={{ padding: 20, alignItems: 'center' }}>
                  <ActivityIndicator size="small" color={colors.primary} />
                </View>
              ) : null
            }
            ListEmptyComponent={
              <View style={styles.centered}>
                <Text color={colors.textSecondary} fontSize={16}>No leads found</Text>
              </View>
            }
          />
        )}
      </YStack>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  }
});
