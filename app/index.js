import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function HomeScreen() {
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
          <Text style={{ fontSize: 16, color: '#8A8A8A', marginBottom: 4 }}>こんにちは</Text>
          <Text style={{ fontSize: 28, fontWeight: '600', color: '#3D3D3D', letterSpacing: -0.5 }}>
            お部屋を変えてみよう
          </Text>
        </View>

        {/* メインカード */}
        <TouchableOpacity
          style={{
            backgroundColor: '#8B7355',
            borderRadius: 24,
            padding: 24,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 32,
            shadowColor: '#8B7355',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.2,
            shadowRadius: 16,
            elevation: 8,
          }}
          activeOpacity={0.8}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 20, fontWeight: '600', color: '#FFFFFF', marginBottom: 6 }}>
              新しいレイアウトを探す
            </Text>
            <Text style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.8)' }}>
              AIがあなたの部屋を変身させます
            </Text>
          </View>
          <View style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            justifyContent: 'center',
            alignItems: 'center',
            marginLeft: 16,
          }}>
            <Text style={{ fontSize: 24 }}>✨</Text>
          </View>
        </TouchableOpacity>

        {/* クイックアクション */}
        <View style={{ marginBottom: 28 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#3D3D3D', marginBottom: 16 }}>
            クイックスタート
          </Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                padding: 20,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#F0F0F0',
              }}
              activeOpacity={0.7}
            >
              <View style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: '#D4C4B0',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 12,
              }}>
                <Text style={{ fontSize: 20 }}>📷</Text>
              </View>
              <Text style={{ fontSize: 13, color: '#3D3D3D', fontWeight: '500', textAlign: 'center' }}>
                写真を撮る
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                padding: 20,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#F0F0F0',
              }}
              activeOpacity={0.7}
            >
              <View style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: '#D4C4B0',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 12,
              }}>
                <Text style={{ fontSize: 20 }}>🖼️</Text>
              </View>
              <Text style={{ fontSize: 13, color: '#3D3D3D', fontWeight: '500', textAlign: 'center' }}>
                アルバムから
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                padding: 20,
                alignItems: 'center',
                borderWidth: 1,
                borderColor: '#F0F0F0',
              }}
              activeOpacity={0.7}
            >
              <View style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: '#D4C4B0',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 12,
              }}>
                <Text style={{ fontSize: 20 }}>💡</Text>
              </View>
              <Text style={{ fontSize: 13, color: '#3D3D3D', fontWeight: '500', textAlign: 'center' }}>
                スタイル選択
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 最近のプロジェクト */}
        <View style={{ marginBottom: 28 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#3D3D3D', marginBottom: 16 }}>
            最近のプロジェクト
          </Text>
          <View style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 40,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#F0F0F0',
          }}>
            <Text style={{ fontSize: 16, color: '#8A8A8A', marginBottom: 4 }}>
              まだプロジェクトがありません
            </Text>
            <Text style={{ fontSize: 14, color: '#8A8A8A', opacity: 0.7 }}>
              写真を撮って始めましょう
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
