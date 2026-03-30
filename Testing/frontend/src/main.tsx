import { createRoot } from 'react-dom/client'
import './index.css'
import { Layout } from './Components/LayoutArea/Layout/Layout.tsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './Redux/Store.ts'
import { interceptor } from './Utils/Interceptor.ts'

(async() => {
  try{
    interceptor.registerInterceptor();
  }catch(err){
    console.log(err);
  }
})();

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  </Provider>
)
