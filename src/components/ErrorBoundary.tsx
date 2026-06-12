import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  render() {
    if (this.state.error) {
      if (this.props.fallback) return this.props.fallback
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
          <div className="mb-4 text-5xl">!</div>
          <h2 className="text-lg font-bold text-ink-900 dark:text-ink-100 mb-2">
            页面出错了
          </h2>
          <p className="text-sm text-ink-500 dark:text-ink-400 max-w-md mb-4">
            {this.state.error.message}
          </p>
          <button
            onClick={() => {
              this.setState({ error: null })
              window.location.reload()
            }}
            className="px-4 py-2 rounded-xl bg-accent-500 text-white text-sm font-medium hover:bg-accent-400 transition-colors cursor-pointer"
          >
            刷新页面
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
