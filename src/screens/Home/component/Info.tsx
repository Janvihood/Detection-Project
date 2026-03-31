import {View, Text} from 'native-base';
import React from 'react';
import {Alert, TouchableOpacity} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import InfoCard from './InfoCard';

interface IInfo {
  navigation: any;
}

const Tabs =[
  {
    id:1,
    title:"Water Management",
    icon: <FontAwesome5 style={{fontSize: 40, color: '#D9D5C9'}} name="hand-holding-water"
    />,
    path:"WaterManagement"
  },
  {
    id:2,
    title:"Electricity",
    icon: <MaterialIcons style={{fontSize: 40, color: '#D9D5C9'}} name="electrical-services"
    />,
    path:"Electricity"
  },
  {
    id:1,
    title:"Health Care",
    icon: <AntDesign style={{fontSize: 40, color: '#D9D5C9'}} name="medicinebox"
    />,
    path:"HealthCare"
  },
  {
    id:1,
    title:"Government Scheme",
    icon: <MaterialCommunityIcons style={{fontSize: 40, color: '#D9D5C9'}} name="book-open-page-variant-outline"
    />,
    path:"GovermentScheme"
  },

]
export default function Info(props: IInfo) {
  const {navigation} = props;

  const handleContact = () => navigation.navigate('Contact');
  return (
    <View>
    {Tabs.map((item)=>{
      return(
        <InfoCard icon={item.icon} title={item.title} handleCard={()=>navigation.navigate(item.path)}/>
      )
    })}
    
    </View>
  );
}
