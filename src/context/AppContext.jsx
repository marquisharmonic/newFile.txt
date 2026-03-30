import { createContext, useContext, useReducer } from 'react'

const initialState = {
  isPaid: false,
  activePhase: null,        // 'reset' | 'matrix' | 'command'
  diagnosisPath: null,      // 'identity' | 'activation' | 'mind'
  activatedNodes: [],       // array of activated node ids
  genesisBlock: null,       // Phase 1 output text
  matrixData: {
    skills: '',
    background: [],
    commitment: 5,
    intention: null,        // 'income' | 'impact' | 'identity'
  },
  selectedFramework: null,  // 'identity-matrix' | 'destroyer-cqb' | 'neural-deploy'
  sprintStarted: false,
  sprintDays: Array(7).fill(null), // each: { completed: bool, win: string }
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PAID':
      return { ...state, isPaid: action.payload }
    case 'SET_PHASE':
      return { ...state, activePhase: action.payload }
    case 'ACTIVATE_NODE':
      if (state.activatedNodes.includes(action.payload)) return state
      return { ...state, activatedNodes: [...state.activatedNodes, action.payload] }
    case 'SET_DIAGNOSIS_PATH':
      return { ...state, diagnosisPath: action.payload }
    case 'SET_GENESIS_BLOCK':
      return { ...state, genesisBlock: action.payload }
    case 'SET_MATRIX_DATA':
      return { ...state, matrixData: { ...state.matrixData, ...action.payload } }
    case 'SET_FRAMEWORK':
      return { ...state, selectedFramework: action.payload }
    case 'START_SPRINT':
      return { ...state, sprintStarted: true }
    case 'LOG_CHECKIN':
      const days = [...state.sprintDays]
      days[action.payload.day] = { completed: true, win: action.payload.win }
      return { ...state, sprintDays: days }
    default:
      return state
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
