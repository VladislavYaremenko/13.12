import './App.css'
import Card from './components/Card/Card'
import MyImage from './components/Image/MyImage'

function App() {

  return (
    <>
      <Card h1text="Книжки для малечi" text="Обирайте 3 книжки за цiною двох для свого малюка!" bgcolor="#c4e9d8">
    <MyImage link='./3.jpg' />
    </Card>
    </>
  )
}

export default App
