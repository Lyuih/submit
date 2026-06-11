import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './components/layout/ThemeProvider'
import { AppLayout } from './components/layout/AppLayout'

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AppLayout />
      </ThemeProvider>
    </BrowserRouter>
  )
}
