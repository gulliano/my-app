import React, { useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useDispatch } from 'react-redux'
import { styles } from '../(tabs)/styles'
import { ajouter } from '../store/slices/taskSlice'

interface FormAddProps {
  onAddSuccess?: () => void
}

const FormAdd: React.FC<FormAddProps> = ({ onAddSuccess }) => {

    //
    const [textTache, setTextTache] = useState('')
    
    const dispatch = useDispatch() ;

    // Fonction pour ajouter une tache
    const addTodo = () => {  
        console.log('textTache : ' , textTache)
        
        ///
           const newTodo = {
              id: Date.now().toString(),
              title: textTache,
              completed: false,
            };

            dispatch(ajouter(newTodo)) ;

            setTextTache('') ;

            // Appeler le callback si fourni (pour fermer le modal)
            if (onAddSuccess) {
              onAddSuccess()
            }
 
     } // end addTodo

  return (
   
         <View style={styles.inputContainer}>
           <TextInput
             style={styles.input}
             placeholder="Ajouter une nouvelle tâche..."
             value={textTache}
             onChangeText={setTextTache}
             onSubmitEditing={addTodo}
           />
           <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
             <Text style={styles.addBtnText}>+</Text>
           </TouchableOpacity>
         </View>
  )
}

export default FormAdd