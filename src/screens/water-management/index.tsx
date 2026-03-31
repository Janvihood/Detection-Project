import React from 'react';
import Header from '../../components/Header';
import {Title} from '../../components/Typography';
import {Keyboard, TouchableWithoutFeedback, View} from 'react-native';
import ExpandableView from '../../components/ExpandableView';
import {ScrollView} from 'native-base';
import ComplaintForm from '../..//components/ComplaintForm';

const Content = [
  {
    id: '1',
    title: 'What are the water resources in villages?',
    description:
      'Houses usually have wells. Wells collect ground water and also gets filled through rain. There are also common wells and handpumps. Apart from this, they also depend on rivers.',
  },
  {
    id: '2',
    title: 'How can we solve water problems in villages?',
    description:
      'Solutions to addressing water shortages include dams and reservoirs, rainwater harvesting, aqueducts, desalination, water reuse, and water conservation.',
  },
  {
    id: '3',
    title: 'Contact Us',
    description:
      'Swapnil Nagpure (Works at water department of warud) 8999932188',
  },
];

function WaterManagement() {
  return (
    <>
      <Header />
      <ScrollView>
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <View>
            <View style={{padding: 5}}>
              <Title
                style={{
                  fontSize: 26,
                  fontWeight: '800',
                  lineHeight: 25,
                  color: '#333',
                  margin: 30,
                }}>
                Water Management
              </Title>
            </View>
            <ExpandableView DATA={Content} />

            <ComplaintForm />
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </>
  );
}

export default WaterManagement;
