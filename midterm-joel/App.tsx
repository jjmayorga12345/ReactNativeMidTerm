import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import ScannerScreen from './src/screens/ScannerScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import { FavoritesProvider } from './src/context/FavoritesContext';
import { RootTabParamList, ScannerStackParamList } from './src/navigation/types';

const Tab = createBottomTabNavigator<RootTabParamList>();
const ScannerStack = createNativeStackNavigator<ScannerStackParamList>();

function ScannerStackGroup() {
  return (
    <ScannerStack.Navigator initialRouteName="BarCode">
      <ScannerStack.Screen name="BarCode" component={ScannerScreen} options={{ title: 'QR Scanner' }} />
      <ScannerStack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Product' }} />
    </ScannerStack.Navigator>
  );
}

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer theme={DefaultTheme}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ color, size, focused }) => {
              const map: Record<string, [string, string]> = {
                ScannerStack: ['qr-code-outline', 'qr-code'],
                Favorites: ['heart-outline', 'heart'],
              };
              const pair = map[route.name] ?? ['ellipse-outline', 'ellipse'];
              return <Ionicons name={(focused ? pair[1] : pair[0]) as any} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen
            name="ScannerStack"
            component={ScannerStackGroup}
            options={{ title: 'Scanner' }}
            listeners={({ navigation }) => ({
              tabPress: (e) => {
                e.preventDefault();
                navigation.navigate('ScannerStack', { screen: 'BarCode' });
              },
            })}
          />
          <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Favorites' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}
