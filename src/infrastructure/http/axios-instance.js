import axios from 'axios'
import { HTTP_CONSTANTS } from './http.constants'
import { setupRequestInterceptor } from './interceptors/request.interceptor'
import { setupResponseInterceptor } from './interceptors/response.interceptor'

/** The one HTTP client. Features wrap it in their own infrastructure/api module. */
export const httpClient = axios.create({
  baseURL: HTTP_CONSTANTS.BASE_URL,
  timeout: HTTP_CONSTANTS.TIMEOUT,
  withCredentials: true,
  headers: { 'Content-Type': HTTP_CONSTANTS.CONTENT_TYPE },
  // Axios can add a CSRF header itself. security/csrf.js does it instead.
  xsrfCookieName: '',
})

setupRequestInterceptor(httpClient)
setupResponseInterceptor(httpClient)
