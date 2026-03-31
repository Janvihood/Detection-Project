import React, {ReactElement} from 'react';
import {TouchableOpacity} from 'react-native';
import {View, Text} from 'native-base';

interface IInfoCard {
  handleCard: (e: any) => void;
  icon: ReactElement;
  title: string;
}
const InfoCard = (props: IInfoCard) => {
  const {handleCard, icon, title} = props;
  return (
    <TouchableOpacity onPress={handleCard}>
      <View
        mt={5}
        width="100%"
        justifyContent="space-between"
        flexDirection="row"
        // p={9}
        px={5}
        py={5}
        bg="#333639"
        borderRadius={10}>
        <View justifyContent="center">{icon}</View>
        <View justifyContent="center">
          <Text color="#D9D5C9" fontWeight="500" flexWrap="wrap" width={200} fontSize={29}>
            {title}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default InfoCard;
