import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const menuItems = [
  { id: '1', icon: '🖼️', title: '保存したレイアウト', count: 0 },
  { id: '2', icon: '❤️', title: 'お気に入り', count: 0 },
  { id: '3', icon: '📦', title: '注文履歴', count: 0 },
  { id: '4', icon: '🏠', title: 'マイルーム設定', subtitle: '部屋の情報を管理' },
];

const settingsItems = [
  { id: '1', icon: '🔔', title: '通知設定' },
  { id: '2', icon: '🎨', title: 'テーマ' },
  { id: '3', icon: '❓', title: 'ヘルプ' },
  { id: '4', icon: '📄', title: '利用規約' },
];

export default function MyPageScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#FAFAFA' }}>
      <StatusBar style="dark" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 60, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ヘッダー */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 28, fontWeight: '600', color: '#3D3D3D', letterSpacing: -0.5 }}>
            マイページ
          </Text>
        </View>

        {/* プロフィールカード */}
        <View style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          padding: 24,
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 28,
          borderWidth: 1,
          borderColor: '#F0F0F0',
        }}>
          <View style={{ marginRight: 16 }}>
            <View style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              backgroundColor: '#D4C4B0',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 28 }}>👤</Text>
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 20, fontWeight: '600', color: '#3D3D3D', marginBottom: 8 }}>
              ゲスト
            </Text>
            <TouchableOpacity
              style={{
                backgroundColor: '#8B7355',
                paddingVertical: 8,
                paddingHorizontal: 16,
                borderRadius: 12,
                alignSelf: 'flex-start',
              }}
              activeOpacity={0.7}
            >
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>
                ログイン / 登録
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* メインメニュー */}
        <View style={{ marginBottom: 24 }}>
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: '#F0F0F0',
          }}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 16,
                  borderBottomWidth: index < menuItems.length - 1 ? 1 : 0,
                  borderBottomColor: '#F0F0F0',
                }}
                activeOpacity={0.6}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <View style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: '#D4C4B0',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 14,
                  }}>
                    <Text style={{ fontSize: 18 }}>{item.icon}</Text>
                  </View>
                  <View>
                    <Text style={{ fontSize: 16, color: '#3D3D3D', fontWeight: '500' }}>
                      {item.title}
                    </Text>
                    {item.subtitle && (
                      <Text style={{ fontSize: 13, color: '#8A8A8A', marginTop: 2 }}>
                        {item.subtitle}
                      </Text>
                    )}
                  </View>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  {item.count !== undefined && (
                    <Text style={{ fontSize: 15, color: '#8A8A8A', marginRight: 8 }}>
                      {item.count}
                    </Text>
                  )}
                  <Text style={{ fontSize: 22, color: '#8A8A8A', fontWeight: '300' }}>›</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 統計 */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#8A8A8A', marginBottom: 12, paddingLeft: 4 }}>
            統計
          </Text>
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 20,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            borderWidth: 1,
            borderColor: '#F0F0F0',
          }}>
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={{ fontSize: 24, fontWeight: '600', color: '#8B7355', marginBottom: 4 }}>0</Text>
              <Text style={{ fontSize: 13, color: '#8A8A8A' }}>生成回数</Text>
            </View>
            <View style={{ width: 1, height: 40, backgroundColor: '#F0F0F0' }} />
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={{ fontSize: 24, fontWeight: '600', color: '#8B7355', marginBottom: 4 }}>0</Text>
              <Text style={{ fontSize: 13, color: '#8A8A8A' }}>保存済み</Text>
            </View>
            <View style={{ width: 1, height: 40, backgroundColor: '#F0F0F0' }} />
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={{ fontSize: 24, fontWeight: '600', color: '#8B7355', marginBottom: 4 }}>0</Text>
              <Text style={{ fontSize: 13, color: '#8A8A8A' }}>シェア</Text>
            </View>
          </View>
        </View>

        {/* 設定 */}
        <View style={{ marginBottom: 24 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#8A8A8A', marginBottom: 12, paddingLeft: 4 }}>
            設定
          </Text>
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: '#F0F0F0',
          }}>
            {settingsItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 16,
                  borderBottomWidth: index < settingsItems.length - 1 ? 1 : 0,
                  borderBottomColor: '#F0F0F0',
                }}
                activeOpacity={0.6}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                  <View style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: '#D4C4B0',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 14,
                  }}>
                    <Text style={{ fontSize: 18 }}>{item.icon}</Text>
                  </View>
                  <Text style={{ fontSize: 16, color: '#3D3D3D', fontWeight: '500' }}>
                    {item.title}
                  </Text>
                </View>
                <Text style={{ fontSize: 22, color: '#8A8A8A', fontWeight: '300' }}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* アプリ情報 */}
        <View style={{ alignItems: 'center', paddingVertical: 20 }}>
          <Text style={{ fontSize: 13, color: '#8A8A8A' }}>RoomVision v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}
