import Timer from './components/Timer'

export default function App(): JSX.Element {
  return (
    <div className="app">
      <header className="app-header">
        <h1>番茄钟</h1>
      </header>
      <main>
        <Timer />
      </main>
    </div>
  )
}
