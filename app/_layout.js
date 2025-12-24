import { DynamicColorIOS, Platform } from 'react-native';
import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';

const ACCENT_COLOR = '#8B7355';

export default function TabLayout() {
  return (
    <NativeTabs
      minimizeBehavior="onScrollDown"
      labelStyle={{
        color: Platform.OS === 'ios'
          ? DynamicColorIOS({ dark: 'white', light: '#3D3D3D' })
          : '#3D3D3D',
      }}
      tintColor={Platform.OS === 'ios'
        ? DynamicColorIOS({ dark: 'white', light: ACCENT_COLOR })
        : ACCENT_COLOR
      }
    >
      <NativeTabs.Trigger name="index">
        <Icon sf={{ default: 'house', selected: 'house.fill' }} />
        <Label>ホーム</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="shopping">
        <Icon sf={{ default: 'bag', selected: 'bag.fill' }} />
        <Label>ショッピング</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="mypage">
        <Icon sf={{ default: 'person', selected: 'person.fill' }} />
        <Label>マイページ</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
