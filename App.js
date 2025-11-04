/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import { View } from 'react-native';
import ToDo from './Component/ToDo'
// import Login from './Component/Login'
function App() {


  return (
    <View style={{flex:1,backgroundColor:'#fff'}}>
      <ToDo />
      {/* <Login/> */}
    </View>

  );
}
export default App;
