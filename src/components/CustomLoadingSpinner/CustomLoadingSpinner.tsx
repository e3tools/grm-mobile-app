import React from 'react'
import { View, ActivityIndicator } from 'react-native';
import { colors } from '../../utils/colors';

type Props = {}

const CustomLoadingSpinner = (props: Props) => {
  return (
    <View style={{flex: 1, justifyContent: "center"}}>
      <ActivityIndicator size="small" color={colors.primary} />
    </View>
  );
}

export default CustomLoadingSpinner;