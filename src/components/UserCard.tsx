import React, { JSX } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Checkbox } from 'react-native-paper';
import { MaterialIcons } from '@expo/vector-icons';

type User = {
  id?: string;
  username: string;
  email: string;
  password: string;
  image?: string; // base64 string
};

type UserCardProps = {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  isSelectMode?: boolean;
  isSelected?: boolean;
  onSelect?: (user: User) => void;
  renderImage?: () => JSX.Element | null;
};

const UserCard: React.FC<UserCardProps> = ({
  user,
  onEdit,
  onDelete,
  isSelectMode = false,
  isSelected = false,
  onSelect,
  renderImage,
}) => {
  if (!user) return null;

  return (
    <Card style={styles.card} elevation={2}>
      <View style={styles.container}>
        {isSelectMode && (
          <TouchableOpacity onPress={() => onSelect && onSelect(user)}>
            <Checkbox status={isSelected ? 'checked' : 'unchecked'} color="#007AFF" />
          </TouchableOpacity>
        )}

        {renderImage ? (
          renderImage()
        ) : (
          <Image
            source={user.image ? { uri: user.image } : undefined}
            style={styles.avatar}
          />
        )}

        <View style={styles.info}>
          <Text style={styles.name}>{user.username}</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Text style={styles.password}>Mật khẩu: {user.password}</Text>
        </View>

        {!isSelectMode && (
          <View style={styles.icons}>
            <TouchableOpacity style={styles.iconButton} onPress={() => onEdit(user)}>
              <MaterialIcons name="edit" size={24} color="#007AFF" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={() => onDelete(user)}>
              <MaterialIcons name="delete" size={24} color="#FF3B30" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    marginHorizontal: 12,
    borderRadius: 16,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#1E90FF',
    marginRight: 15,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  email: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  password: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
    marginTop: 2,
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 12,
  },
});

export default UserCard;
