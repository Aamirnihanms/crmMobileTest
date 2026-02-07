// Standard screen wrapper using Tamagui for layout and purple + white theme.
// Use this as the outermost container in most screens for consistency.

import React from "react";
import { YStack } from "tamagui";

export default function ScreenContainer({ children }) {
  return (
    <YStack
      flex={1}
      padding="$4"
      backgroundColor="$background"
      space="$4"
    >
      {children}
    </YStack>
  );
}

