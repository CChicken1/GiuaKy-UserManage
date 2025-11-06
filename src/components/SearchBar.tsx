import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Searchbar, IconButton } from 'react-native-paper';

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  onToggleSelectMode: () => void;
  isSelectMode: boolean;
};

const SearchBarComponent: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  onToggleSelectMode,
  isSelectMode,
}) => {
  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Tìm kiếm theo tên hoặc email..."
        value={value}
        onChangeText={onChangeText}
        style={styles.searchbar}
      />
      <IconButton
              icon={isSelectMode ? 'check-circle' : 'checkbox-multiple-marked-outline'}
              iconColor={isSelectMode ? '#1E90FF' : '#999'}
              size={26}
              onPress={onToggleSelectMode}
              style={styles.iconButton} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 12,
  marginVertical: 10,
  backgroundColor: '#fff',
  borderRadius: 12,
  shadowColor: '#000',
  shadowOpacity: 0.05,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 2 },
  elevation: 3,
  },
  searchbar: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: '#fff',
    elevation: 2,
  },
  iconButton: {
    marginLeft: 6,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
});

export default SearchBarComponent;
