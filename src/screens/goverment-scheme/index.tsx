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
    title: 'schemes by government for villagers',
    description:
      'Bharat Nirman, Pradhan Mantri Gram Sadak Yojana, Sarva Shiksha Abhiyan, MGNREGA, Integrated Child Development Services, and more',
  },
  {
    id: '2',
    title: 'The most important scheme for rural development',
    description:
      'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) 2005: The scheme was introduced as a social measure that guarantees “the right to work”.',
  },
  {
    id: '3',
    title: 'Contacts',
    description:
      `Sunita Dhavale (Sarpanch) Grampanchayat${"\n"}warud(Railway) +91-9860664459,${"\n"}Gaurav Raut (Ward Member)${"\n"}+91-8329139794`
  },
];

function GovermentScheme() {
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
                Government Scheme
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

export default GovermentScheme;
