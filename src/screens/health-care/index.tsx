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
    title: 'What is the role of village health?',
    description:
      "The committee has been formed to take collective actions on issues related to health and its social determinants at the village level. They are particularly envisaged as being central to 'local level community action' under NRHM, which would develop to support the process of Decentralised Health Planning",
  },
  {
    id: '2',
    title: 'What is village health Council?',
    description:
      'The VHSC are village level bodies which comprise key stakeholders in a village and which serve as a forum for village planning and monitoring. Usually the members of the Village Council are made to be the members of the VHSC.',
  },
  {
    id: '3',
    title: 'NEAR BY HOSPITAL',
    description: 'Mahatma Gandhi institute of medical science Sevagram.',
  },
  {
    id: '4',
    title: 'NEAR BY MEDICINE STORE',
    description: 'Renuka medical store, Sevagram.  9561465480',
  },
  {
    id: '5',
    title: 'DOCTER',
    description:
      'Dr. Badal Bhandarkar (MBBS, MD) (works at MGMS hospital as a senior doctor) 9403135946',
  },
];

function HealthCare() {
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
                Health Care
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

export default HealthCare;
