import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './components/layout/ThemeProvider'
import { AppLayout } from './components/layout/AppLayout'
import { ErrorBoundary } from './components/ErrorBoundary'

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ThemeProvider>
          <AppLayout />
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
