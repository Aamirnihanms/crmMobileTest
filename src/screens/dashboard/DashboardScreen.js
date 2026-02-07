// High-level overview for admins: metrics, charts, quick actions, etc.
// TODO: Use dashboard API hooks to load data and render cards/charts.

import React, { useEffect, useState } from "react";
import { ScrollView, Dimensions, StyleSheet, View } from "react-native";
import { H1, Paragraph, XStack, YStack, Card, Text, Button, Avatar } from "tamagui";
import { LineChart } from "react-native-chart-kit";
import { ArrowUpRight, ArrowDownRight, TrendingUp, Users, DollarSign, Activity } from "lucide-react-native";
import ScreenContainer from "../../components/common/ScreenContainer";
import { colors } from "../../config/theme";
import { getLeads } from "../../api/services/leadsService";
import { useNavigation } from "@react-navigation/native";

const screenWidth = Dimensions.get("window").width;

function StatsCard({ title, value, change, icon: Icon, color }) {
  const isPositive = change?.startsWith("+");
  return (
    <Card
      bordered={false}
      elevate
      width={160}
      height={140}
      backgroundColor="white"
      borderRadius={16}
      padding="$3"
      shadowColor="rgba(0,0,0,0.05)"
      shadowRadius={8}
      shadowOffset={{ width: 0, height: 4 }}
    >
      <YStack justifyContent="space-between" flex={1}>
        <XStack justifyContent="space-between" alignItems="center">
          <View style={{ backgroundColor: color + '20', padding: 8, borderRadius: 10 }}>
            <Icon size={20} color={color} />
          </View>
          {change && (
            <XStack alignItems="center" space="$1">
              {isPositive ? <ArrowUpRight size={14} color={colors.success} /> : <ArrowDownRight size={14} color={colors.danger} />}
              <Text fontSize={12} color={isPositive ? colors.success : colors.danger} fontWeight="600">{change}</Text>
            </XStack>
          )}
        </XStack>

        <YStack>
          <Text fontSize={14} color={colors.textSecondary} fontWeight="500">{title}</Text>
          <Text fontSize={24} color={colors.textPrimary} fontWeight="800">{value}</Text>
        </YStack>
      </YStack>
    </Card>
  );
}

function TrendingItem({ item, onPress }) {
  // Random score for demo
  const score = (Math.random() * (9.9 - 7.0) + 7.0).toFixed(1);

  return (
    <Card
      bordered={false}
      elevate
      width={140}
      height={160}
      backgroundColor="white"
      borderRadius={16}
      padding="$3"
      marginRight="$3"
      onPress={onPress}
      animation="quick"
      pressStyle={{ scale: 0.98 }}
    >
      <YStack alignItems="center" space="$2" justifyContent="center" flex={1}>
        <View style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }}>
          <Text fontSize={20} fontWeight="bold" color={colors.primary}>{item.name?.[0]}</Text>
        </View>
        <Text fontSize={14} fontWeight="700" color={colors.textPrimary} numberOfLines={1} textAlign="center">{item.name}</Text>
        <Text fontSize={12} color={colors.textSecondary} numberOfLines={1}>{item.lead_status_details?.name}</Text>
        <View style={{ marginTop: 8, backgroundColor: colors.success + '20', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 }}>
          <Text fontSize={12} color={colors.success} fontWeight="700">{score}</Text>
        </View>
      </YStack>
    </Card>
  );
}

export default function DashboardScreen() {
  const navigation = useNavigation();
  const [trendingLeads, setTrendingLeads] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        // Fetch leads to populate "Trending"
        const data = await getLeads({ page_size: 5 });
        setTrendingLeads(data.results || []);
      } catch (e) {
        console.error(e);
      }
    }
    load();
  }, []);

  const chartConfig = {
    backgroundGradientFrom: "white",
    backgroundGradientTo: "white",
    color: (opacity = 1) => `rgba(47, 128, 237, ${opacity})`, // Primary Blue
    strokeWidth: 3,
    barPercentage: 0.5,
    useShadowColorFromDataset: false,
    decimalPlaces: 0,
    labelColor: (opacity = 1) => colors.textSecondary,
    propsForDots: {
      r: "5",
      strokeWidth: "2",
      stroke: "white"
    }
  };

  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        data: [20, 45, 28, 80, 99, 43],
        color: (opacity = 1) => `rgba(47, 128, 237, ${opacity})`,
        strokeWidth: 3
      }
    ],
    legend: ["New Leads"]
  };

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <YStack space="$5">

          {/* Header */}
          <XStack justifyContent="space-between" alignItems="center" marginTop="$2">
            <YStack>
              <Text fontSize={16} color={colors.textSecondary}>Good Morning,</Text>
              <Text fontSize={24} fontWeight="800" color={colors.textPrimary}>Alexandra 👋</Text>
            </YStack>
            <Button circular size="$4" backgroundColor="white" icon={<Activity size={20} color={colors.textPrimary} />} />
          </XStack>

          {/* Overview Cards Scroll */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20, paddingHorizontal: 20 }}>
            <XStack space="$3" paddingBottom="$4" paddingTop="$2">
              <StatsCard title="Total Balance" value="$24,500" change="+15%" icon={DollarSign} color="#F59E0B" />
              <StatsCard title="New Leads" value="128" change="+8%" icon={Users} color="#8B5CF6" />
              <StatsCard title="Conversion" value="32%" change="-2%" icon={TrendingUp} color="#10B981" />
            </XStack>
          </ScrollView>

          {/* Chart Section */}
          <YStack space="$3">
            <XStack justifyContent="space-between" alignItems="center">
              <Text fontSize={18} fontWeight="700" color={colors.textPrimary}>Leads Growth</Text>
              <Button size="$2" variant="outlined">Weekly</Button>
            </XStack>

            <Card bordered={false} elevate backgroundColor="white" borderRadius={16} padding="$0" overflow="hidden">
              <LineChart
                data={data}
                width={screenWidth - 40}
                height={220}
                chartConfig={chartConfig}
                bezier
                style={{
                  borderRadius: 16,
                  paddingRight: 40, // fix right edge clipping
                  paddingTop: 20
                }}
                withInnerLines={false}
                withOuterLines={false}
              />
            </Card>
          </YStack>

          {/* Trending Items */}
          <YStack space="$3">
            <XStack justifyContent="space-between" alignItems="center">
              <Text fontSize={18} fontWeight="700" color={colors.textPrimary}>Trending Leads</Text>
              <Text fontSize={14} color={colors.primary} fontWeight="600" onPress={() => navigation.navigate("Leads")}>See All</Text>
            </XStack>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20, paddingHorizontal: 20 }}>
              <XStack space="$0" paddingBottom="$4">
                {trendingLeads.map((lead) => (
                  <TrendingItem
                    key={lead.id}
                    item={lead}
                    onPress={() => navigation.navigate("Leads", {
                      screen: "LeadDetails",
                      params: { leadId: lead.id }
                    })}
                  />
                ))}
              </XStack>
            </ScrollView>
          </YStack>

        </YStack>
      </ScrollView>
    </ScreenContainer>
  );
}

