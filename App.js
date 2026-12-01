import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  SafeAreaView,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const categories = [
  { name: 'Cupcakes', image: require('./assets/category-cupcakes.jpg'), accent: '#D9577A', tint: '#FCE4EC', note: 'Plein de glaçages colorés' },
  { name: 'Donuts', image: require('./assets/donut-assorted.jpg'), accent: '#D9577A', tint: '#FCE4EC', note: 'Nos beignes gourmands' },
  { name: 'Cafés', image: require('./assets/category-coffee.jpg'), accent: '#D9577A', tint: '#FCE4EC', note: 'Chaud ou glacé' },
  { name: 'Jus', image: require('./assets/category-juice.jpg'), accent: '#D9577A', tint: '#FCE4EC', note: 'Frais et fruités' },
  { name: 'Macarons', image: require('./assets/macaron-rainbow.jpg'), accent: '#D9577A', tint: '#FCE4EC', note: 'Coques colorées & crème' },
  { name: 'Boissons', image: require('./assets/category-beverages.jpg'), accent: '#D9577A', tint: '#FCE4EC', note: 'Thés, chocolat & smoothies' },
];

const products = [
  { id: 'donut-glaze', name: 'Sucre & glaçage', type: 'Donuts', price: 2.75, image: require('./assets/donut-classic.jpg'), description: 'Le classique tout doux', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'donut-chocolate', name: 'Chocolat', type: 'Donuts', price: 3.25, image: require('./assets/donut-chocolate-sprinkle.jpg'), description: 'Enrobé de chocolat fondant', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'donut-strawberry', name: 'Fraise', type: 'Donuts', price: 3.25, image: require('./assets/donut-pink-sprinkle.jpg'), description: 'Glaçage rose & vermicelles', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'donut-maple', name: 'Érable', type: 'Donuts', price: 3.5, image: require('./assets/donut-assorted.jpg'), description: 'Un petit goût du Québec', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'cupcake-raspberry', name: 'Framboise & crème', type: 'Cupcakes', price: 3.75, image: require('./assets/cupcake-raspberry-cream.png'), description: 'Crème rose et framboise fraîche', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'cupcake-pink-blue', name: 'Rose & bleu gourmand', type: 'Cupcakes', price: 4.25, image: require('./assets/cupcake-pink-blue.png'), description: 'Glaçage rose et bleu tout doux', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'cupcake-chocolate-vanilla', name: 'Chocolat & vanille', type: 'Cupcakes', price: 4, image: require('./assets/cupcake-chocolate-vanilla.png'), description: 'Gâteau chocolat, crème vanillée', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'cupcake-strawberry', name: 'Fraise', type: 'Cupcakes', price: 4, image: require('./assets/cupcake-strawberry-cream.jpg'), description: 'Glaçage rose à la fraise', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'cupcake-chocolate', name: 'Chocolat', type: 'Cupcakes', price: 4, image: require('./assets/cupcake-choco.jpg'), description: 'Chocolat & crème onctueuse', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'cupcake-pistachio', name: 'Confettis colorés', type: 'Cupcakes', price: 4.25, image: require('./assets/cupcake-purple-sprinkle.jpg'), description: 'Crème violette & éclats multicolores', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'latte', name: 'Latte vanille', type: 'Cafés', price: 4.25, image: require('./assets/coffee-heart.jpg'), description: 'Espresso, lait & vanille', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'cappuccino', name: 'Cappuccino', type: 'Cafés', price: 4.25, image: require('./assets/coffee-swan.jpg'), description: 'Espresso et mousse de lait', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'mocha', name: 'Moka', type: 'Cafés', price: 4.5, image: require('./assets/coffee-closeup.jpg'), description: 'Café et chocolat onctueux', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'iced', name: 'Café glacé', type: 'Cafés', price: 4.5, image: require('./assets/coffee-iced.jpg'), description: 'Doux, frais et énergisant', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'juice-orange', name: 'Jus d’orange', type: 'Jus', price: 3.75, image: require('./assets/juice-orange-fresh.jpg'), description: 'Fraîchement pressé', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'juice-mix', name: 'Jus multifruits', type: 'Jus', price: 4, image: require('./assets/juice-mix.jpg'), description: 'Un mélange plein de fraîcheur', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'juice-orange-citrus', name: 'Orange & citron', type: 'Jus', price: 4, image: require('./assets/juice-orange-glass.jpg'), description: 'Un plein de vitamines', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'juice-citrus', name: 'Jus d’agrumes', type: 'Jus', price: 4.25, image: require('./assets/juice-citrus.jpg'), description: 'Orange et citron fraîchement pressés', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'macaron-vanilla', name: 'Macaron vanille', type: 'Macarons', price: 2.25, image: require('./assets/macaron-pink.jpg'), description: 'Coque croquante, cœur vanillé', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'macaron-strawberry', name: 'Macaron fraise', type: 'Macarons', price: 2.25, image: require('./assets/macaron-cream-stack.jpg'), description: 'Coque rose et crème fruitée', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'macaron-pistachio', name: 'Macaron pistache', type: 'Macarons', price: 2.5, image: require('./assets/macaron-blue-plate.jpg'), description: 'Crème onctueuse à la pistache', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'macaron-chocolate', name: 'Macaron chocolat', type: 'Macarons', price: 2.5, image: require('./assets/macaron-rainbow.jpg'), description: 'Ganache riche au chocolat', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'cocoa', name: 'Chocolat chaud', type: 'Boissons', price: 4, image: require('./assets/cocoa-marshmallow.jpg'), description: 'Chocolat crémeux & guimauves', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'tea', name: 'Thé chaud', type: 'Boissons', price: 3.5, image: require('./assets/tea.jpg'), description: 'Thé délicat, servi bien chaud', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'iced-tea', name: 'Thé glacé citron', type: 'Boissons', price: 3.75, image: require('./assets/tea-iced-lemon.jpg'), description: 'Thé frais, citron & glaçons', accent: '#D9577A', tint: '#FCE4EC' },
  { id: 'berry-smoothie', name: 'Smoothie aux fruits rouges', type: 'Boissons', price: 4.5, image: require('./assets/berry-smoothie.jpg'), description: 'Fraise, framboise & bleuet', accent: '#D9577A', tint: '#FCE4EC' },
];

const money = (amount) => `${amount.toFixed(2).replace('.', ',')} $`;

export default function App() {
  const [showMenu, setShowMenu] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cart, setCart] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);

  const visibleProducts = selectedCategory
    ? products.filter((product) => product.type === selectedCategory)
    : [];
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const total = useMemo(
    () => products.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0),
    [cart],
  );

  const addToCart = (id) => {
    setOrderPlaced(false);
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  };

  const placeOrder = () => {
    setCart({});
    setOrderPlaced(true);
  };

  if (!showMenu) {
    return (
      <SafeAreaView style={styles.welcomeSafeArea}>
        <StatusBar style="light" />
        <ScrollView contentContainerStyle={styles.welcomeContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.welcomeHeader}>
            <View style={styles.welcomeBrandMark}><Text style={styles.welcomeBrandEmoji}>☕</Text></View>
            <View style={styles.welcomeBrandCopy}>
              <Text style={styles.welcomeBrand}>CAFÉ BEIGNE</Text>
              <Text style={styles.welcomeBrandCaption}>CAFÉ · DONUTS · DOUCEURS</Text>
            </View>
            <View style={styles.welcomeOpenBadge}>
              <View style={styles.welcomeOpenDot} />
              <Text style={styles.welcomeOpenText}>BIENVENUE</Text>
            </View>
          </View>

          <View style={styles.welcomeIntro}>
            <Text style={styles.welcomeEyebrow}>FAIT AVEC AMOUR À MONTRÉAL</Text>
            <Text style={styles.welcomeTitle}>Une petite pause,{'\n'}un grand <Text style={styles.welcomeTitleAccent}>sourire.</Text></Text>
            <Text style={styles.welcomeDescription}>Des douceurs colorées et des boissons réconfortantes pour égayer ta journée.</Text>
          </View>

          <View style={styles.welcomePhotoCard}>
            <View style={styles.welcomePhotoGlow} />
            <Image source={require('./assets/donut-assorted.jpg')} style={styles.welcomePhoto} resizeMode="contain" />
            <View style={styles.welcomePhotoLabel}>
              <Text style={styles.welcomePhotoLabelText}>FRAIS DU JOUR</Text>
              <Text style={styles.welcomePhotoCaption}>De bons moments commencent ici</Text>
            </View>
          </View>

          <View style={styles.welcomeFooter}>
            <TouchableOpacity
              style={styles.welcomeButton}
              onPress={() => setShowMenu(true)}
              accessibilityLabel="Découvrir le menu"
            >
              <Text style={styles.welcomeButtonText}>Découvrir le menu</Text>
              <Text style={styles.welcomeButtonArrow}>→</Text>
            </TouchableOpacity>
            <Text style={styles.welcomeFootnote}>Ta prochaine douceur préférée t’attend.</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>BONJOUR! <Text style={styles.brandEmoji}>☀️</Text></Text>
            <Text style={styles.location}>Café, donuts & petites douceurs</Text>
          </View>
          <View style={styles.avatar}><Text style={styles.avatarText}>🍒</Text></View>
        </View>

        <View style={styles.hero}>
          <View style={styles.heroText}>
            <Text style={styles.heroEyebrow}>UN PEU DE JOIE DANS TA JOURNÉE</Text>
            <Text style={styles.heroTitle}>La vie est{'\n'}plus jolie{'\n'}avec un donut !</Text>
            <Text style={styles.heroCopy}>Des douceurs faites avec amour 💛</Text>
          </View>
          <View style={styles.heroPhotoWrap}>
            <Image source={require('./assets/donuts.jpg')} style={styles.heroDonut} resizeMode="contain" />
            <View style={styles.heroSparkle}><Text style={styles.heroSparkleText}>✨</Text></View>
          </View>
          <View style={styles.heroBadge}><Text style={styles.heroBadgeText}>FRAIS DU JOUR 🍩</Text></View>
        </View>

        {!selectedCategory ? (
          <>
            <View style={styles.sectionHeading}>
              <View>
                <Text style={styles.sectionTitle}>Qu’est-ce qui te ferait plaisir ?</Text>
                <Text style={styles.sectionSubtitle}>Choisis une photo pour découvrir nos saveurs 💕</Text>
              </View>
            </View>
            <View style={styles.categoryGrid}>
              {categories.map((item) => {
                const count = products.filter((product) => product.type === item.name).length;
                return (
                  <TouchableOpacity
                    key={item.name}
                    style={[styles.categoryCard, { backgroundColor: item.tint }]}
                    onPress={() => setSelectedCategory(item.name)}
                    accessibilityLabel={`Voir les choix de ${item.name}`}
                  >
                    <View style={styles.categoryPhotoFrame}>
                      <Image source={item.image} style={styles.categoryPhoto} resizeMode="contain" />
                    </View>
                    <Text style={[styles.categoryTitle, { color: item.accent }]}>{item.name}</Text>
                    <Text style={styles.categoryNote}>{item.note}</Text>
                    <View style={[styles.categoryCount, { backgroundColor: item.accent }]}>
                      <Text style={styles.categoryCountText}>{count} choix  ›</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        ) : (
          <>
            <TouchableOpacity style={styles.backButton} onPress={() => setSelectedCategory(null)}>
              <Text style={styles.backButtonText}>‹  Retour aux catégories</Text>
            </TouchableOpacity>
            <View style={styles.sectionHeading}>
              <View>
                <Text style={styles.sectionTitle}>{selectedCategory}</Text>
                <Text style={styles.sectionSubtitle}>Choisis ta saveur préférée 💕</Text>
              </View>
            </View>
            <View style={styles.productGrid}>
              {visibleProducts.map((product) => (
                <View key={product.id} style={styles.productCard}>
                  <View style={[styles.productImage, { backgroundColor: product.tint }]}>
                    <Image source={product.image} style={styles.productPhoto} resizeMode="contain" />
                    {cart[product.id] > 0 && (
                      <View style={styles.quantityBadge}><Text style={styles.quantityText}>{cart[product.id]}</Text></View>
                    )}
                  </View>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productDescription}>{product.description}</Text>
                  <View style={styles.productFooter}>
                    <Text style={styles.price}>{money(product.price)}</Text>
                    <TouchableOpacity style={[styles.addButton, { backgroundColor: product.accent }]} onPress={() => addToCart(product.id)} accessibilityLabel={`Ajouter ${product.name} au panier`}>
                      <Text style={styles.addButtonText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}

        {orderPlaced && (
          <View style={styles.confirmation}>
            <Text style={styles.confirmationText}>☀️  Merci ! Votre commande est confirmée.</Text>
          </View>
        )}

        {cartCount > 0 && (
          <TouchableOpacity style={styles.cartButton} onPress={placeOrder}>
            <View style={styles.cartIcon}><Text style={styles.cartIconText}>🛍</Text></View>
            <Text style={styles.cartButtonText}>Commander · {cartCount} article{cartCount > 1 ? 's' : ''}</Text>
            <Text style={styles.cartTotal}>{money(total)}</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.footer}>Fait avec amour à Montréal  🍩  ☕  🧁</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  welcomeSafeArea: { flex: 1, backgroundColor: '#512D3A' },
  welcomeContainer: { width: '100%', maxWidth: 560, minHeight: '100%', alignSelf: 'center', paddingHorizontal: 25, paddingTop: 14, paddingBottom: 20, justifyContent: 'space-between' },
  welcomeHeader: { flexDirection: 'row', alignItems: 'center' },
  welcomeBrandMark: { width: 44, height: 44, borderRadius: 15, backgroundColor: '#FCE4EC', alignItems: 'center', justifyContent: 'center' },
  welcomeBrandEmoji: { fontSize: 22 },
  welcomeBrandCopy: { marginLeft: 11, flex: 1 },
  welcomeBrand: { color: '#FFF9F1', fontSize: 12, fontWeight: '900', letterSpacing: 0.9 },
  welcomeBrandCaption: { color: '#D5AAB8', fontSize: 7, fontWeight: '700', letterSpacing: 0.7, marginTop: 4 },
  welcomeOpenBadge: { flexDirection: 'row', alignItems: 'center', borderRadius: 15, paddingVertical: 7, paddingHorizontal: 10, backgroundColor: '#6E3F50' },
  welcomeOpenDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#F6C2D0', marginRight: 6 },
  welcomeOpenText: { color: '#FFF3F6', fontSize: 8, fontWeight: '800', letterSpacing: 0.7 },
  welcomeIntro: { marginTop: 22 },
  welcomeEyebrow: { color: '#F6C2D0', fontSize: 9, fontWeight: '900', letterSpacing: 1.8 },
  welcomeTitle: { color: '#FFF9F1', fontSize: 26, fontWeight: '900', lineHeight: 32, letterSpacing: -0.4, marginTop: 10 },
  welcomeTitleAccent: { color: '#E58BA5' },
  welcomeDescription: { color: '#E5CBD2', fontSize: 12, lineHeight: 18, marginTop: 9, maxWidth: 340 },
  welcomePhotoCard: { height: 150, maxHeight: 340, marginTop: 12, borderRadius: 28, overflow: 'hidden', backgroundColor: '#FCE4EC', alignItems: 'center', justifyContent: 'center' },
  welcomePhotoGlow: { position: 'absolute', width: 210, height: 210, borderRadius: 105, backgroundColor: '#E9B8C6', opacity: 0.52 },
  welcomePhoto: { width: '100%', height: '100%' },
  welcomePhotoLabel: { position: 'absolute', left: 15, right: 15, bottom: 14, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10, backgroundColor: 'rgba(81, 45, 58, 0.9)' },
  welcomePhotoLabelText: { color: '#E58BA5', fontSize: 8, fontWeight: '900', letterSpacing: 1.4 },
  welcomePhotoCaption: { color: '#FFF9F1', fontSize: 12, fontWeight: '700', marginTop: 4 },
  welcomeFooter: { marginTop: 12 },
  welcomeButton: { minHeight: 54, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 17, paddingHorizontal: 18, backgroundColor: '#E58BA5' },
  welcomeButtonText: { color: '#512D3A', fontSize: 14, fontWeight: '900' },
  welcomeButtonArrow: { color: '#512D3A', fontSize: 20, fontWeight: '700', marginLeft: 10 },
  welcomeFootnote: { color: '#D5AAB8', fontSize: 10, textAlign: 'center', marginTop: 8 },
  safeArea: { flex: 1, backgroundColor: '#FFF5F7' },
  container: { width: '100%', maxWidth: 920, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 12, paddingBottom: 30 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  brand: { color: '#7F4053', fontSize: 16, fontWeight: '900', letterSpacing: 1.2 },
  brandEmoji: { fontSize: 15 },
  location: { color: '#A27D88', fontSize: 11, marginTop: 5 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FCE4EC', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontWeight: '800', fontSize: 20 },
  hero: { minHeight: 224, backgroundColor: '#EF7096', borderRadius: 26, padding: 19, overflow: 'hidden', justifyContent: 'center' },
  heroText: { width: '66%', zIndex: 1 },
  heroEyebrow: { color: '#FFE0E8', fontSize: 8, fontWeight: '900', letterSpacing: 1.1 },
  heroTitle: { color: '#FFF9F1', fontSize: 29, fontWeight: '900', lineHeight: 32, marginTop: 9 },
  heroCopy: { color: '#FFF5F7', fontSize: 10, marginTop: 8 },
  heroPhotoWrap: { position: 'absolute', right: 13, top: 34, width: 136, height: 128, borderWidth: 4, borderColor: '#F6C2D0', borderRadius: 18, overflow: 'hidden', backgroundColor: '#FFF5F7' },
  heroDonut: { width: '100%', height: '100%' },
  heroSparkle: { position: 'absolute', top: 4, right: 9 },
  heroSparkleText: { fontSize: 23 },
  heroBadge: { position: 'absolute', bottom: 14, right: 13, backgroundColor: '#F6C2D0', borderRadius: 13, paddingVertical: 7, paddingHorizontal: 10 },
  heroBadgeText: { color: '#693447', fontSize: 8, fontWeight: '900', letterSpacing: 0.5 },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 27, marginBottom: 14 },
  sectionTitle: { color: '#512D3A', fontSize: 21, fontWeight: '900' },
  sectionSubtitle: { color: '#A27D88', fontSize: 10, marginTop: 4 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  categoryCard: { width: '48.2%', marginBottom: 13, borderRadius: 19, padding: 10, borderWidth: 1, borderColor: '#F0CBD6' },
  categoryPhotoFrame: { aspectRatio: 1.45, borderRadius: 13, overflow: 'hidden', backgroundColor: '#FFF9FB', alignItems: 'center', justifyContent: 'center' },
  categoryPhoto: { width: '100%', height: '100%' },
  categoryTitle: { fontSize: 16, fontWeight: '900', marginTop: 9 },
  categoryNote: { color: '#96717B', fontSize: 9, marginTop: 3 },
  categoryCount: { alignSelf: 'flex-start', borderRadius: 11, paddingVertical: 5, paddingHorizontal: 8, marginTop: 9 },
  categoryCountText: { color: '#FFFFFF', fontSize: 9, fontWeight: '800' },
  backButton: { alignSelf: 'flex-start', borderRadius: 15, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#FCE4EC', marginTop: 4 },
  backButtonText: { color: '#7F4053', fontSize: 11, fontWeight: '800' },
  productGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 14 },
  productCard: { width: '48.2%', maxWidth: 360, borderRadius: 19, backgroundColor: '#FFF9FB', padding: 9, borderWidth: 1, borderColor: '#F0CBD6', shadowColor: '#7F4053', shadowOpacity: 0.08, shadowRadius: 9, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  productImage: { aspectRatio: 1.45, borderRadius: 14, overflow: 'hidden', marginBottom: 9 },
  productPhoto: { width: '100%', height: '100%' },
  quantityBadge: { position: 'absolute', top: 7, right: 7, backgroundColor: '#7F4053', minWidth: 23, height: 23, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  quantityText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  productName: { color: '#512D3A', fontSize: 13, fontWeight: '800', marginTop: 2 },
  productDescription: { color: '#A27D88', fontSize: 9, marginTop: 4 },
  productFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 },
  price: { color: '#7F4053', fontSize: 13, fontWeight: '900' },
  addButton: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  addButtonText: { color: '#FFFFFF', fontSize: 21, lineHeight: 24, fontWeight: '500' },
  confirmation: { padding: 14, marginTop: 18, borderRadius: 13, backgroundColor: '#FCE4EC' },
  confirmationText: { color: '#7F4053', fontSize: 12, fontWeight: '700', textAlign: 'center' },
  cartButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#7F4053', borderRadius: 17, padding: 14, marginTop: 20 },
  cartIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: '#956176', alignItems: 'center', justifyContent: 'center' },
  cartIconText: { fontSize: 17 },
  cartButtonText: { flex: 1, color: '#FFFFFF', fontSize: 13, fontWeight: '700', marginLeft: 10 },
  cartTotal: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  footer: { color: '#A27D88', fontSize: 10, textAlign: 'center', marginTop: 25 },
});
