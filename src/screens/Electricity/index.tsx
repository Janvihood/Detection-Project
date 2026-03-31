import React from 'react';
import Header from '../../components/Header';
import {Title} from '../../components/Typography';
import {Keyboard, TouchableWithoutFeedback, View} from 'react-native';
import ExpandableView from '../../components/ExpandableView';
import {ScrollView} from 'native-base';
import ComplaintForm from '../../components/ComplaintForm';

const Content = [
  {
    id: '1',
    title: 'What is the role of electricity in village?',
    description:
      'Electricity got many prominent uses in rural India not just for power supply but also for farming as farmers can use machinery to ease their work. Also, electricity can provide internet in the area and it can help them to improve their skills',
  },
  {
    id: '2',
    title: 'What are sources of power supply in rural area?',
    description:
      'Non-grid sources such as solar home systems, rechargeable batteries, mini-grids, and diesel generators form an important part of the rural electricity mix.',
  },
  {
    id: '3',
    title: 'What are the 5 importance of electricity?',
    description:
      'People use electricity for lighting, heating, cooling, and refrigeration and for operating appliances, computers, electronics, machinery, and public transportation systems.',
  },
  {
    id: '4',
    title: 'Contact Us',
    description:
      'Yugant Tarhekar (electrician at Mahavitran, Sevagram) 7066337770',
  },
];

function Electricity() {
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
                Electricity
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

export default Electricity;
