import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { View, Text } from 'react-native';

// Screens
import MapScreen from './MapScreen';
import OrderHistoryScreen from './screens/OrderHistoryScreen';
import WalletScreen from './screens/WalletScreen';
import RewardsScreen from './screens/RewardsScreen';
import ReferFriendScreen from './screens/ReferFriendScreen';
import ServiceAreasScreen from './screens/ServiceAreasScreen';
import HelpScreen from './screens/HelpScreen';
import HelpDetailScreen from './screens/HelpDetailScreen';
import ChatSupportScreen from './screens/ChatSupportScreen';
import EmailSupportScreen from './screens/EmailSupportScreen';
import CallSupportScreen from './screens/CallSupportScreen';
import SettingsScreen from './screens/SettingsScreen';
import ProfileInformationScreen from './screens/ProfileInformationScreen';
import SecurityPrivacyScreen from './screens/SecurityPrivacyScreen';
import ChangePasswordScreen from './screens/ChangePasswordScreen';
import LoginActivityScreen from './screens/LoginActivityScreen';
import DeviceDetailScreen from './screens/DeviceDetailScreen';
import TransactionHistoryScreen from './screens/TransactionHistoryScreen';
import NotificationSettingsScreen from './screens/NotificationSettingsScreen';
import AppPreferencesScreen from './screens/AppPreferencesScreen';
import NotificationScreen from './screens/NotificationScreen';
import DeliveryScreen from './screens/DeliveryScreen';
import LocationPickerScreen from './screens/LocationPickerScreen';
import AvailableOperatorsScreen from './screens/AvailableOperatorsScreen';
import ConfirmFlightScreen from './screens/ConfirmFlightScreen';
import BookingConfirmedScreen from './screens/BookingConfirmedScreen';
import TrackDeliveryScreen from './screens/TrackDeliveryScreen';
import ServicesScreen from './screens/ServicesScreen';
import AddFundsScreen from './screens/AddFundsScreen';
import AddPaymentMethodScreen from './screens/AddPaymentMethodScreen';
import RebookDroneScreen from './screens/RebookDroneScreen';
import OperatorChatScreen from './screens/OperatorChatScreen';
import ConfirmFlightDetailsScreen from './screens/ConfirmFlightDetailsScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import ServiceRequestFormScreen from './screens/ServiceRequestFormScreen';
import FindingOperatorScreen from './screens/FindingOperatorScreen';
import DeliverySuccessScreen from './screens/DeliverySuccessScreen';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WalletProvider } from './context/WalletContext';
import { DeliveryProvider } from './context/DeliveryContext';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <WalletProvider>
        <DeliveryProvider>
          <NavigationContainer>
            <StatusBar style="auto" />
            <Stack.Navigator
              screenOptions={{
                headerShown: false, // Hide default header as screens have their own
                headerBackTitleVisible: false,
              }}
            >
              <Stack.Screen
                name="Home"
                component={MapScreen}
              />
              <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
              <Stack.Screen name="Wallet" component={WalletScreen} />
              <Stack.Screen name="Rewards" component={RewardsScreen} />
              <Stack.Screen name="ReferFriend" component={ReferFriendScreen} />
              <Stack.Screen name="ServiceAreas" component={ServiceAreasScreen} />
              <Stack.Screen name="Help" component={HelpScreen} />
              <Stack.Screen name="HelpDetail" component={HelpDetailScreen} />
              <Stack.Screen name="ChatSupport" component={ChatSupportScreen} />
              <Stack.Screen name="EmailSupport" component={EmailSupportScreen} />
              <Stack.Screen name="CallSupport" component={CallSupportScreen} />
              <Stack.Screen name="Settings" component={SettingsScreen} />
              <Stack.Screen name="ProfileInformation" component={ProfileInformationScreen} />
              <Stack.Screen name="SecurityPrivacy" component={SecurityPrivacyScreen} />
              <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
              <Stack.Screen name="LoginActivity" component={LoginActivityScreen} />
              <Stack.Screen name="DeviceDetail" component={DeviceDetailScreen} />
              <Stack.Screen name="TransactionHistory" component={TransactionHistoryScreen} />
              <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} />
              <Stack.Screen name="AppPreferences" component={AppPreferencesScreen} />
              <Stack.Screen name="Notifications" component={NotificationScreen} />
              <Stack.Screen name="Delivery" component={DeliveryScreen} />
              <Stack.Screen name="LocationPicker" component={LocationPickerScreen} />
              <Stack.Screen name="AvailableOperators" component={AvailableOperatorsScreen} />
              <Stack.Screen name="ConfirmFlight" component={ConfirmFlightScreen} />
              <Stack.Screen name="BookingConfirmed" component={BookingConfirmedScreen} />
              <Stack.Screen name="TrackDelivery" component={TrackDeliveryScreen} />
              <Stack.Screen name="Services" component={ServicesScreen} />
              <Stack.Screen name="AddFunds" component={AddFundsScreen} />
              <Stack.Screen name="AddPaymentMethod" component={AddPaymentMethodScreen} />
              <Stack.Screen name="RebookDrone" component={RebookDroneScreen} />
              <Stack.Screen name="OperatorChat" component={OperatorChatScreen} />
              <Stack.Screen name="ConfirmFlightDetails" component={ConfirmFlightDetailsScreen} />
              <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
              <Stack.Screen name="ServiceRequestForm" component={ServiceRequestFormScreen} />
              <Stack.Screen name="FindingOperator" component={FindingOperatorScreen} />
              <Stack.Screen name="DeliverySuccess" component={DeliverySuccessScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </DeliveryProvider>
      </WalletProvider>
    </SafeAreaProvider>
  );
}
