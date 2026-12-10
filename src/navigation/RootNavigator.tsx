import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Book } from '../types/Book';
import { ExploreScreen } from '../screens/ExploreScreen';
import { BookDetailsScreen } from '../screens/BookDetailsScreen';
import { ShelfScreen } from '../screens/ShelfScreen';
import { NotesScreen } from '../screens/NotesScreen';
import { theme } from '../theme';

export type ExploreStackParamList = {
  Explore: undefined;
  Details: { book: Book };
};

export type ShelfStackParamList = {
  Shelf: undefined;
  Notes: { bookId: number };
};

const ExploreStack = createNativeStackNavigator<ExploreStackParamList>();
const ShelfStack = createNativeStackNavigator<ShelfStackParamList>();
const Tabs = createBottomTabNavigator();

function ExploreNavigator() {
  return (
    <ExploreStack.Navigator>
      <ExploreStack.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          title: 'Explorar',
          headerTintColor: theme.colors.primary,
          headerTitleStyle: { fontFamily: theme.fontFamily },
        }}
      />
      <ExploreStack.Screen
        name="Details"
        component={BookDetailsScreen}
        options={{
          title: 'Detalhes do livro',
          headerTintColor: theme.colors.primary,
          headerTitleStyle: { fontFamily: theme.fontFamily },
        }}
      />
    </ExploreStack.Navigator>
  );
}

function ShelfNavigator() {
  return (
    <ShelfStack.Navigator>
      <ShelfStack.Screen
        name="Shelf"
        component={ShelfScreen}
        options={{
          title: 'Minha Estante',
          headerTintColor: theme.colors.primary,
          headerTitleStyle: { fontFamily: theme.fontFamily },
        }}
      />
      <ShelfStack.Screen
        name="Notes"
        component={NotesScreen}
        options={{
          title: 'Anotações de Leitura',
          headerTintColor: theme.colors.primary,
          headerTitleStyle: { fontFamily: theme.fontFamily },
        }}
      />
    </ShelfStack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.muted,
        tabBarLabelStyle: { fontFamily: theme.fontFamily },
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.primarySoft,
        },
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === 'Explorar') {
            return (
              <Ionicons
                name={focused ? 'compass' : 'compass-outline'}
                size={size}
                color={color}
              />
            );
          }
          return (
            <Ionicons
              name={focused ? 'library' : 'library-outline'}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tabs.Screen name="Explorar" component={ExploreNavigator} />
      <Tabs.Screen name="Minha Estante" component={ShelfNavigator} />
    </Tabs.Navigator>
  );
}
