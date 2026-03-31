import {NativeBaseProvider} from 'native-base';
import React from 'react';
import {Provider} from 'react-redux';
import {theme} from './theme';
import NavContainer from './navigation';
import {store} from './redux/store';
import {PersistGate} from 'redux-persist/integration/react';
import {persistStore, persistReducer} from 'redux-persist';
import QueryProvider from './provider/QueryProvider';

let persist = persistStore(store);
function App() {
  return (
    <NativeBaseProvider theme={theme}>
      <Provider store={store}>
        <QueryProvider>
          <PersistGate loading={null} persistor={persist}>
            <NavContainer />
          </PersistGate>
        </QueryProvider>
      </Provider>
    </NativeBaseProvider>
  );
}

export default App;
