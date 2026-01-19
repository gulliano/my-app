import React, { useState } from 'react'
import { Modal, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Provider } from 'react-redux'
import FloatingActionButton from '../components/FloatingActionButton'
import FormAdd from '../components/FormAdd'
import Header from '../components/Header'
import List from '../components/List'
import { store } from '../store/store'
import { styles } from './styles'

const index = () => {
  const [showAddModal, setShowAddModal] = useState(false)

  const handleFabPress = () => {
    setShowAddModal(true)
  }

  const handleCloseModal = () => {
    setShowAddModal(false)
  }

  return (
    <GestureHandlerRootView>
      <Provider store={store}>
        <View style={styles.container}>

          {/* <ExempleSwipe /> */}
         <Header />
          <FormAdd />
          <List /> 

          {/* Bouton flottant */}
          <FloatingActionButton onPress={handleFabPress} />

          {/* Modal pour ajouter une tâche */}
          <Modal
            visible={showAddModal}
            transparent={true}
            animationType="slide"
            onRequestClose={handleCloseModal}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <FormAdd onAddSuccess={handleCloseModal} />
              </View>
            </View>
          </Modal>
        </View>
      </Provider>
    </GestureHandlerRootView>
  )
}

export default index
