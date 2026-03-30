/* eslint-disable @typescript-eslint/no-explicit-any */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Layout } from './Components/LayoutArea/Layout/Layout.tsx'
import { BrowserRouter } from 'react-router-dom'
import { interceptor } from './Utils/Interceptor.ts'
import { Provider } from 'react-redux'
import { store } from './Redux/Store.ts'


(async () => {
  try {
    interceptor.registerInterceptor();
    // await movieService.getAllMovies();
  } catch (err: any) {
    console.log(err.message);

  }
})();

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <StrictMode>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </StrictMode>,
  </Provider>
)
