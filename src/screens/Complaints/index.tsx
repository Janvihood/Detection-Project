import React from 'react';
import Header from '../../components/Header';
import {Title} from '../../components/Typography';
import {
  Box,
  Heading,
  View,
  Text,
  Spinner,
  Avatar,
  FlatList,
  VStack,
  Spacer,
  HStack,
  ScrollView,
} from 'native-base';
import {UseGetAllComplaints} from '../../hook/querys/complaints/UseGetAllComplaints';
import moment from 'moment';

function Complaints() {
  const {data, refetch, isRefetching} = UseGetAllComplaints();
  console.log('checkData', JSON.stringify(data, null, 2));
  const complaintType = (type: number) => {
    switch (type) {
      case 0:
        return 'Water Management';
        break;
      case 1:
        return 'Electricity';
        break;
      case 2:
        return 'Health Care';
        break;
      case 3:
        return 'Government Scheme';
        break;
      default:
        break;
    }
  };
  return (
    <>
      <Header />
      <View style={{flex: 1}}>
        <View style={{padding: 5}}>
          <Title
            style={{
              fontSize: 26,
              fontWeight: '800',
              lineHeight: 25,
              color: '#333',
              margin: 30,
            }}>
            Complaints
          </Title>
        </View>
        <ScrollView>
          <Box p="4" background="#f4f4f4">
            <Box
              borderBottomWidth="1"
              flexDirection="row"
              _dark={{
                borderColor: 'muted.50',
              }}
              borderColor="muted.800"
              pl={['0', '4']}
              pr={['0', '5']}
              py="2">
              <Text style={{flex: 1, fontSize: 20}}>No.</Text>
              <Text style={{flex: 3, fontSize: 20, width:700}}>Complaint</Text>
              <Text style={{flex: 2, fontSize: 20}}>Name</Text>
              <Text style={{flex: 1, fontSize: 20}}>Type</Text>
              <Text style={{flex: 1, fontSize: 20}}>Date</Text>
            </Box>
            {data?.data.length !== 0 ? (
              data?.data?.map((item, index) => {
                return (
                  <Box
                    borderBottomWidth="1"
                    key={item.id}
                    flexDirection="row"
                    _dark={{
                      borderColor: 'muted.50',
                    }}
                    borderColor="muted.800"
                    pl={['0', '4']}
                    pr={['0', '5']}
                    py="2">
                    <Text style={{flex: 1}}>{index + 1}</Text>
                    <Text
                      style={{flex: 3, flexWrap: 'wrap', marginHorizontal: 3}}>
                      {item?.complaintText}
                    </Text>
                    <Text
                      style={{flex: 2, flexWrap: 'wrap', marginHorizontal: 3}}>
                      {item?.fullName}
                    </Text>
                    <Text
                      style={{flex: 1, flexWrap: 'wrap', marginHorizontal: 3}}>
                      {complaintType(item.complaintType)}
                    </Text>
                    <Text style={{flex: 1}}>
                      {moment(item?.createdOn).format('MMMM Do YYYY, h:mm:ss')}
                    </Text>
                  </Box>
                );
              })
            ) : (
              <HStack
                space={8}
                justifyContent="center"
                alignItems="center"
                height="200">
                <Spinner color="warning.500" />
              </HStack>
            )}
          </Box>
        </ScrollView>
      </View>
    </>
  );
}

export default Complaints;
