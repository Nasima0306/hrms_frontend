import { HttpInterceptorFn } from '@angular/common/http';

// export const jwtInterceptor: HttpInterceptorFn = (req, next) => {

//   // Don't attach JWT to login request
//   if (req.url.includes('/api/auth/login')) {
//     return next(req);
//   }

//   const token = localStorage.getItem('token');

//   if (token) {
//     req = req.clone({
//       setHeaders: {
//         Authorization: `Bearer ${token}`
//       }
//     });
//   }

//   return next(req);
// };



export const jwtInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem("token");

  console.log("Interceptor");
  console.log("URL:", req.url);
  console.log("Token:", token);

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};