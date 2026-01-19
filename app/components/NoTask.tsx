import React from 'react'
import { Text } from 'react-native'
import { styles } from '../(tabs)/styles'

const NoTask = () => {
  return (
           <Text style={styles.emptyText}>Aucune tâche pour le moment</Text>
  )
}

export default NoTask