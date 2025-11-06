import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Alert, Image } from 'react-native';
import { Button, Text, Searchbar, IconButton, FAB, Portal, Modal } from 'react-native-paper';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import UserCard from './UserCard';
import AddUserForm from './AddForm';
import EditUserForm from './EditForm';

const PAGE_SIZE = 4;

const UserList: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [visible, setVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);

  // Load user từ Firestore
  const fetchUsers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'users'));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUsers(data);
    } catch (error) {
      console.error('Lỗi khi tải dữ liệu:', error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  //  Edit
  const handleEdit = (user: any) => {
    setEditingUser(user);
    setVisible(true);
  };

  // Xóa user
  const handleDelete = async (user: any) => {
    Alert.alert('Xóa', `Bạn có chắc muốn xóa user: ${user.username}?`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'OK',
        onPress: async () => {
          await deleteDoc(doc(db, 'users', user.id));
          fetchUsers();
        },
      },
    ]);
  };

  // Search
  const filteredUsers = users.filter(
    u =>
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / PAGE_SIZE);
  const startIndex = page * PAGE_SIZE;
  const pagedUsers = filteredUsers.slice(startIndex, startIndex + PAGE_SIZE);

  const toggleSelectMode = () => {
    setIsSelectMode(!isSelectMode);
    setSelectedUsers([]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Tìm theo tên hoặc email..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchbar}
        />
        <IconButton
          icon={isSelectMode ? 'close' : 'check'}
          iconColor="#007AFF"
          size={26}
          onPress={toggleSelectMode}
        />

        {/* NÚT THÊM USER - MỚI */}
        {!isSelectMode && (
  <Button
    mode="contained"
    icon="plus"
    onPress={() => {
      setEditingUser(null);
      setVisible(true);
    }}
    contentStyle={{ height: 44, paddingHorizontal: 10 }}
    style={{ marginLeft: 8, borderRadius: 10 }}
    labelStyle={{ fontSize: 12, fontWeight: '600' }}
    buttonColor="#6C5CE7"
  >
    Thêm người dùng
  </Button>
)}
      </View>

      {/* Danh sách user */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {pagedUsers.length > 0 ? (
          pagedUsers.map(user => (
            <UserCard
              key={user.id}
              user={user}
              onEdit={handleEdit}
              onDelete={handleDelete}
              isSelectMode={isSelectMode}
              isSelected={selectedUsers.includes(user.id)}
              renderImage={() =>
                user.image ? (
                  <Image
                    source={{ uri: user.image }}
                    style={{ width: 60, height: 60, borderRadius: 30 }}
                  />
                ) : null
              }
            />
          ))
        ) : (
          <Text style={styles.emptyText}>Không tìm thấy người dùng</Text>
        )}
      </ScrollView>

      {/* Phân trang */}
      {!isSelectMode && filteredUsers.length > PAGE_SIZE && (
        <View style={styles.pagination}>
          <Button
            mode="contained-tonal"
            onPress={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
          >
            Trang trước
          </Button>
          <Text style={styles.pageText}>
            {page + 1} / {totalPages || 1}
          </Text>
          <Button
            mode="contained-tonal"
            onPress={() => setPage(p => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
          >
            Trang sau
          </Button>
        </View>
      )}

      {/* Modal Add/Edit */}
      <Portal>
        <Modal
          visible={visible}
          onDismiss={() => {
            setVisible(false);
            setEditingUser(null);
          }}
          contentContainerStyle={styles.modalContainer}
        >
          {editingUser ? (
            <EditUserForm
              user={editingUser}
              onClose={() => {
                setVisible(false);
                setEditingUser(null);
              }}
              onUpdated={fetchUsers}
            />
          ) : (
            <AddUserForm
              onClose={() => setVisible(false)}
              onAdded={fetchUsers}
            />
          )}
        </Modal>
      </Portal>

    </View>
  );
};

export default UserList;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFF' },
  scroll: { flex: 1 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, marginVertical: 10 },
  searchbar: { flex: 1, marginRight: 5, elevation: 2 },
  pagination: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginVertical: 12 },
  pageText: {
    marginHorizontal: 12, fontWeight: '600', fontSize: 14,
    color: '#333',
  },
  emptyText: { textAlign: 'center', color: '#666', marginTop: 30 },
  deleteSelectedButton: { margin: 15, borderRadius: 8 },
  modalContainer: {
    backgroundColor: 'white',
    margin: 20,
    padding: 25,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  input: { marginBottom: 12, borderRadius: 10 },
  fab: {
    position: 'absolute', right: 20, bottom: 30, backgroundColor: '#1E90FF', borderRadius: 50,
    elevation: 6,
  },
});
