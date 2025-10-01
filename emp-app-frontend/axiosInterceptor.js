import axios from "axios";
const axiosInstance=axios.create({
    baseURL:'http://localhost:5000'
    //basicurl of backend
})

// Add a request interceptor
axiosInstance.interceptors.request.use(function (config) {
// logintoken (name used to store token) from localStorage.setItem('logintoken',res.data.token) [login.jsx]
    const accessToken=localStorage.getItem('logintoken');
    if(accessToken){
        if(config){
            config.headers.token=accessToken;
//headers in config(req headers here), attach accessToken to feild name token
        }
    }

    return config;
  }, function (error) {
    // Do something with request error
    return Promise.reject(error);
  },
);

export default axiosInstance;