import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { VolumeProvider } from '@getvolume/react-native';
import { VolumeEvent } from '@getvolume/react-native/lib/typescript/src/components/VolumeProvider/types';
import { Volume } from "@getvolume/react-native";

export default function App() {
  return (
    <VolumeProvider
      showSandboxBanks
      applicationId={"d207b31c-05f0-4870-880f-d54a213fa2d9"}
      volumeEnvironment={"sandbox"}
      onEvent={(event: VolumeEvent) => {
        // Check if this is a payment completion event
    if (event.type === 'PAYMENT_AUTHORIZED_SDP') {
    }
      }}
    >
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
      <Volume
                  paymentMeta={{
                    amount: Number("200"),
                    currency: 'GBP',
                    country: 'GB',
                    reference: "herhehureuer", // Generate new reference value each time PAYMENT_AUTHORIZED_SDP event is emitted
                    merchantPaymentId: "ewjhehhjweh", // Generate new value each time PAYMENT_AUTHORIZED_SDP event is emitted
                  }}
                  onButtonEvent={(event) => {
                    switch (event.type) {
                      case 'GENERIC_ERROR':
                        // Meta does not exist
                        break
                      case 'PAYMENT_AMOUNT_TOO_LARGE':
                      case 'PAYMENT_AMOUNT_TOO_SMALL':
                      case 'PAYMENT_AUTHORIZED_SDP':
                      case 'PAYMENT_INITIATED':
                        break
                      case 'PAYMENT_ERROR':
                        break
                      default:
                        break
                    }
                  }}
                  // buttonContainerStyles={{ marginBottom: 50}}
                  isButtonEnabled={true}
                />
    </View>
    </VolumeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
