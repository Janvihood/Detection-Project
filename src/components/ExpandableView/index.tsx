import React, {useState} from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Divider} from 'native-base';

function ExpandableView({DATA}: any) {
  const [expandedId, setExpandedId] = useState(null);

  const renderItem = ({item}: any) => {
    const isExpanded = item.id === expandedId;
    return (
      <Item
        item={item}
        onPress={() => setExpandedId(isExpanded ? null : item.id)}
        isExpanded={isExpanded}
      />
    );
  };
  return (
    <FlatList
      data={DATA}
      renderItem={renderItem}
      keyExtractor={item => item.id}
    />
  );
}

export default ExpandableView;

const Item = ({item, onPress, isExpanded}: any) => (
  <TouchableOpacity onPress={onPress}>
    <View style={styles.item}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>{item.title}</Text>
        <FontAwesome
          style={{fontSize: 20, color: '#D9D5C9'}}
          name={isExpanded ? 'angle-double-down' : 'angle-double-right'}
        />
      </View>
      {isExpanded && <Divider my={1}/>}
      {isExpanded && <Text style={styles.description}>{item.description}</Text>}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#333639',
    padding: 10,
    borderRadius: 5,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 20,
    color: '#fff',
  },
  description: {
    fontSize: 16,
    color: '#f4f5f6',
    margin:5
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    alignItems: 'center',
    borderBottom: '1px solid #f8f8f8',
  },
});
