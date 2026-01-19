import { createSlice } from "@reduxjs/toolkit";

export const taskSlice = createSlice({
    name : 'task',
    initialState : [],
    reducers : {
        ajouter : ( state,actions )=>{
        
            console.log('actions ajouter :' , actions.payload)
            // creation du nouveau state
            const newState = [ actions.payload, ...state] ;
           
           
            // mise à jour du state de task
            return newState ;


        },
         modifier : ( state , actions)=>{
                const id = actions.payload
             
                   return  state.map((item) =>
                        item.id === id ? { ...item, completed: !item.completed } : item
                    )

    
             

        },
        supprimer : ( state , actions )=>{

            console.log('Supprimer la tache :' , actions.payload);

          const newState = state.filter(item => item.id != actions.payload) ;
           return newState  ;
        },
        
    }

});

export const { ajouter, modifier, supprimer } = taskSlice.actions ;
export default taskSlice.reducer ;