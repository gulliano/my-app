import React, { useState } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { Provider } from 'react-redux'
import Products from '../components/ecommerce/Products'
import { store } from '../store/store'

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
      <Products />
      </Provider>
    </GestureHandlerRootView>
  )
}

export default index
