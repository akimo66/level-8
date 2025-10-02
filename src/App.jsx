import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [article, setArticle] = useState([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      
    
    const fetchNews = async () => {
      try {
   
        const res = await fetch('/news.json')
        const data = await res.json()
        setArticle(data.articles)
      }
      catch {
        setError(true)
      }
      finally {
        setLoading(false)
      }
    }
    fetchNews()
  }, 3000);
  }, [])


  return (
    <>
      {loading && (
        <p>ロード中</p>
      )}
      {error && (
        <p>エラー発生</p>
      )}
      {!loading && !error && article.map((data, index) => (
        <div key={index}>
          <h2>{data.title}</h2>
          <p>{data.description}</p>
        </div>
      ))}
    </>
  )
}

export default App
