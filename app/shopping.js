import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const categories = [
  { id: '1', name: 'ソファ', icon: '🛋️' },
  { id: '2', name: 'テーブル', icon: '🪑' },
  { id: '3', name: '照明', icon: '💡' },
  { id: '4', name: '収納', icon: '🗄️' },
  { id: '5', name: 'ベッド', icon: '🛏️' },
];

const featuredItems = [
  { id: '1', name: 'モダンソファ', price: '¥89,000', category: 'ソファ' },
  { id: '2', name: 'ウッドテーブル', price: '¥45,000', category: 'テーブル' },
  { id: '3', name: 'フロアランプ', price: '¥18,000', category: '照明' },
  { id: '4', name: 'シェルフユニット', price: '¥32,000', category: '収納' },
];

export default function ShoppingScreen() {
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
          <Text style={{ fontSize: 28, fontWeight: '600', color: '#3D3D3D', letterSpacing: -0.5, marginBottom: 4 }}>
            ショッピング
          </Text>
          <Text style={{ fontSize: 16, color: '#8A8A8A' }}>AIが提案した家具を探す</Text>
        </View>

        {/* 検索バー */}
        <TouchableOpacity
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            padding: 16,
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 28,
            borderWidth: 1,
            borderColor: '#F0F0F0',
          }}
          activeOpacity={0.7}
        >
          <Text style={{ fontSize: 16, marginRight: 12 }}>🔍</Text>
          <Text style={{ fontSize: 16, color: '#8A8A8A' }}>家具を検索...</Text>
        </TouchableOpacity>

        {/* カテゴリ */}
        <View style={{ marginBottom: 28 }}>
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#3D3D3D', marginBottom: 16 }}>
            カテゴリ
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={{ alignItems: 'center', marginRight: 16 }}
                activeOpacity={0.7}
              >
                <View style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: '#D4C4B0',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 8,
                }}>
                  <Text style={{ fontSize: 24 }}>{category.icon}</Text>
                </View>
                <Text style={{ fontSize: 13, color: '#3D3D3D', fontWeight: '500' }}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* おすすめ商品 */}
        <View style={{ marginBottom: 28 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#3D3D3D' }}>おすすめ</Text>
            <TouchableOpacity>
              <Text style={{ fontSize: 14, color: '#8B7355', fontWeight: '500' }}>すべて見る</Text>
            </TouchableOpacity>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {featuredItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={{
                  width: '48%',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 20,
                  overflow: 'hidden',
                  borderWidth: 1,
                  borderColor: '#F0F0F0',
                }}
                activeOpacity={0.8}
              >
                <View style={{
                  height: 140,
                  backgroundColor: '#D4C4B0',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                  <Text style={{ fontSize: 40, opacity: 0.5 }}>🪑</Text>
                </View>
                <View style={{ padding: 14 }}>
                  <Text style={{
                    fontSize: 11,
                    color: '#8A8A8A',
                    marginBottom: 4,
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}>
                    {item.category}
                  </Text>
                  <Text style={{ fontSize: 15, fontWeight: '600', color: '#3D3D3D', marginBottom: 6 }}>
                    {item.name}
                  </Text>
                  <Text style={{ fontSize: 15, color: '#8B7355', fontWeight: '600' }}>
                    {item.price}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* AIマッチング */}
        <TouchableOpacity
          style={{
            backgroundColor: '#8B7355',
            borderRadius: 24,
            padding: 24,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            shadowColor: '#8B7355',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.2,
            shadowRadius: 16,
            elevation: 8,
          }}
          activeOpacity={0.8}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#FFFFFF', marginBottom: 4 }}>
              AIマッチング
            </Text>
            <Text style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.8)' }}>
              あなたの部屋にぴったりの家具を見つける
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
            <Text style={{ fontSize: 24 }}>🤖</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
